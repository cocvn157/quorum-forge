package quorumforge

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"chain/runtime/unsafe"
	"crypto/sha256"
	"encoding/hex"
	"strconv"
	"strings"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
	"gno.land/p/nt/ufmt/v0"
)

const genesisAuditDigest = "0000000000000000000000000000000000000000000000000000000000000000"

var (
	govInitialized     bool
	signers            []address
	threshold          int
	timelockBlocks     int64
	guardian           address
	proposalsByID      *avl.Tree // key: padUint64Key(id) -> *Proposal
	auditsBySeq        *avl.Tree // key: padUint64Key(seq) -> *AuditEntry
	nextProposalSeq    seqid.ID
	nextAuditSeq       seqid.ID
	latestAuditDigest  string
	availableUgnot     int64
	committedUgnot     int64
	totalFundedUgnot   int64
	totalExecutedUgnot int64
)

func init() {
	proposalsByID = avl.NewTree()
	auditsBySeq = avl.NewTree()
	latestAuditDigest = genesisAuditDigest
}

// InitGovernance initializes the constitutional M-of-N signer set, quorum threshold,
// timelock duration in blocks, and optional neutral Guardian Veto address.
// Can only be called once by an EOA.
func InitGovernance(
	cur realm,
	signersCSV string,
	initThreshold int,
	initTimelockBlocks int64,
	guardianStr string,
) {
	require(cur.Previous().IsUserCall(), "InitGovernance must be called directly by an EOA (maketx call)")
	require(!govInitialized, "governance already initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	rawSigners := strings.Split(signersCSV, ",")
	require(len(rawSigners) >= 1 && len(rawSigners) <= MaxSigners, "signers count must be 1..16")

	parsed := make([]address, 0, len(rawSigners))
	seen := make(map[string]bool)
	for _, raw := range rawSigners {
		clean := strings.TrimSpace(raw)
		addr := address(clean)
		require(addr.IsValid(), "invalid signer address")
		require(!seen[addr.String()], "duplicate signer address")
		seen[addr.String()] = true
		parsed = append(parsed, addr)
	}

	require(initThreshold >= 1 && initThreshold <= len(parsed), "threshold must satisfy 1 <= threshold <= len(signers)")
	require(
		initTimelockBlocks >= MinTimelockBlocks && initTimelockBlocks <= MaxTimelockBlocks,
		"timelockBlocks out of bounds",
	)

	var guardAddr address
	cleanGuardian := strings.TrimSpace(guardianStr)
	if cleanGuardian != "" {
		guardAddr = address(cleanGuardian)
		require(guardAddr.IsValid(), "invalid guardian address")
		require(!seen[guardAddr.String()], "guardian must be distinct from signers")
	}

	govInitialized = true
	signers = parsed
	threshold = initThreshold
	timelockBlocks = initTimelockBlocks
	guardian = guardAddr

	appendAudit(
		"GOV_INITIALIZED",
		0,
		caller,
		0,
		ufmt.Sprintf("%d-of-%d timelock=%d", initThreshold, len(parsed), initTimelockBlocks),
	)
	chain.Emit(
		"GovernanceInitialized",
		"caller", caller.String(),
		"threshold", strconv.Itoa(initThreshold),
		"signer_count", strconv.Itoa(len(parsed)),
		"timelock_blocks", strconv.FormatInt(initTimelockBlocks, 10),
		"guardian", guardAddr.String(),
	)
}

// FundTreasury deposits ugnot into the realm's available reserve pool.
// Enforces EOA OriginSend boundary before accepting funds.
func FundTreasury(cur realm, note string) int64 {
	require(cur.Previous().IsUserCall(), "FundTreasury must be called directly by an EOA (maketx call)")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	cleanNote := strings.TrimSpace(note)
	require(len(cleanNote) <= MaxNoteLen, "note must be <= 280 chars")
	if cleanNote == "" {
		cleanNote = "treasury deposit"
	}

	sent := unsafe.OriginSend()
	amount := sent.AmountOf(DenomUgnot)
	require(amount > 0, "FundTreasury requires positive ugnot attachment")

	availableUgnot = safeAddInt64(availableUgnot, amount)
	totalFundedUgnot = safeAddInt64(totalFundedUgnot, amount)

	appendAudit("TREASURY_FUNDED", 0, caller, amount, cleanNote)
	chain.Emit(
		"TreasuryFunded",
		"funder", caller.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
		"available_ugnot", strconv.FormatInt(availableUgnot, 10),
	)
	return availableUgnot
}

// CreateProposal submits a governance proposal (SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER).
// Only active signers may propose. SPEND proposals immediately commit funds from availableUgnot
// so concurrent proposals can never oversubscribe treasury reserves.
func CreateProposal(
	cur realm,
	kindStr string,
	title string,
	summary string,
	recipientStr string,
	amountUgnot int64,
	newThreshold int,
	newTimelockBlocks int64,
	addSignerStr string,
	removeSignerStr string,
	expiryHeight int64,
) uint64 {
	require(cur.Previous().IsUserCall(), "CreateProposal must be called directly by an EOA (maketx call)")
	require(govInitialized, "governance not initialized")

	proposer := cur.Previous().Address()
	require(isActiveSigner(proposer), "only active signer can create proposal")

	cleanTitle := strings.TrimSpace(title)
	cleanSummary := strings.TrimSpace(summary)
	require(len(cleanTitle) >= 3 && len(cleanTitle) <= MaxTitleLen, "title must be 3..96 chars")
	require(len(cleanSummary) >= 5 && len(cleanSummary) <= MaxSummaryLen, "summary must be 5..512 chars")

	curHeight := runtime.ChainHeight()
	require(expiryHeight > curHeight+timelockBlocks, "expiryHeight must exceed current height + timelockBlocks")

	kind := ProposalKind(strings.TrimSpace(kindStr))
	var recipient address
	var addSigner address
	var removeSigner address

	switch kind {
	case KindSpend:
		recipient = address(strings.TrimSpace(recipientStr))
		require(recipient.IsValid(), "SPEND requires valid recipient address")
		require(amountUgnot > 0, "SPEND amountUgnot must be positive")
		require(amountUgnot <= availableUgnot, "insufficient available treasury for spend commitment")
	case KindParamThreshold:
		require(
			newThreshold >= 1 && newThreshold <= len(signers),
			"PARAM_THRESHOLD requires 1 <= newThreshold <= len(signers)",
		)
		require(
			newTimelockBlocks >= MinTimelockBlocks && newTimelockBlocks <= MaxTimelockBlocks,
			"PARAM_THRESHOLD timelock out of bounds",
		)
	case KindRotateSigner:
		cleanAdd := strings.TrimSpace(addSignerStr)
		cleanRem := strings.TrimSpace(removeSignerStr)
		require(cleanAdd != "" || cleanRem != "", "ROTATE_SIGNER requires addSigner and/or removeSigner")

		if cleanAdd != "" {
			addSigner = address(cleanAdd)
			require(addSigner.IsValid(), "invalid addSigner address")
			require(!isActiveSigner(addSigner), "addSigner is already an active signer")
			if guardian != "" {
				require(addSigner != guardian, "guardian cannot be added as signer")
			}
		}
		if cleanRem != "" {
			removeSigner = address(cleanRem)
			require(removeSigner.IsValid(), "invalid removeSigner address")
			require(isActiveSigner(removeSigner), "removeSigner is not an active signer")
		}
		if addSigner != "" && removeSigner != "" {
			require(addSigner != removeSigner, "addSigner and removeSigner must differ")
		}
		validateSignerRotationInvariant(addSigner, removeSigner, threshold)
	default:
		panic("unsupported proposal kind: must be SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER")
	}

	// Checks-Effects: commit SPEND funds from available -> committed immediately.
	if kind == KindSpend {
		availableUgnot = safeSubInt64(availableUgnot, amountUgnot)
		committedUgnot = safeAddInt64(committedUgnot, amountUgnot)
	}

	propID := uint64(nextProposalSeq.Next())
	p := &Proposal{
		ID:                propID,
		Kind:              kind,
		Title:             cleanTitle,
		Summary:           cleanSummary,
		Proposer:          proposer,
		Recipient:         recipient,
		AmountUgnot:       amountUgnot,
		NewThreshold:      newThreshold,
		NewTimelockBlocks: newTimelockBlocks,
		AddSigner:         addSigner,
		RemoveSigner:      removeSigner,
		Status:            StatusPending,
		CreatedAtHeight:   curHeight,
		ExpiryHeight:      expiryHeight,
		ApproverAddrs:     make([]address, 0, len(signers)),
	}

	// Proposer counts as first approval automatically? No — keep approvals explicit
	// so every signer explicitly signs via ApproveProposal (including 1-of-N or M-of-N clarity).
	proposalsByID.Set(padUint64Key(propID), p)

	appendAudit("PROPOSAL_CREATED", propID, proposer, amountUgnot, string(kind)+": "+cleanTitle)
	chain.Emit(
		"ProposalCreated",
		"proposal_id", strconv.FormatUint(propID, 10),
		"kind", string(kind),
		"proposer", proposer.String(),
		"amount_ugnot", strconv.FormatInt(amountUgnot, 10),
		"expiry_height", strconv.FormatInt(expiryHeight, 10),
	)
	return propID
}

// ApproveProposal records an active signer's approval on a PENDING or QUEUED proposal.
// Transitions PENDING -> QUEUED once active approvals reach threshold, arming the timelock countdown.
func ApproveProposal(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ApproveProposal must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(isActiveSigner(caller), "only active signer can approve proposal")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "proposal is not open for approval")

	curHeight := runtime.ChainHeight()
	require(curHeight < p.ExpiryHeight, "proposal has expired")
	require(!hasSignerApproved(p, caller), "signer already approved this proposal")

	p.ApproverAddrs = append(p.ApproverAddrs, caller)
	recomputeApprovals(p)

	if p.Status == StatusPending && p.ApprovalCount >= threshold {
		p.Status = StatusQueued
		p.QueuedHeight = curHeight
		p.ExecutableAtHeight = safeAddInt64(curHeight, timelockBlocks)
	}

	appendAudit(
		"PROPOSAL_APPROVED",
		proposalID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d status=%s", p.ApprovalCount, threshold, string(p.Status)),
	)
	chain.Emit(
		"ProposalApproved",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approval_count", strconv.Itoa(p.ApprovalCount),
		"status", string(p.Status),
		"executable_at", strconv.FormatInt(p.ExecutableAtHeight, 10),
	)
}

// RevokeApproval allows an active signer to withdraw their approval before execution.
// If active approvals drop below threshold while QUEUED, the proposal demotes back to PENDING
// and resets its timelock countdown.
func RevokeApproval(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "RevokeApproval must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(isActiveSigner(caller), "only active signer can revoke approval")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "cannot revoke approval on terminal proposal")
	require(hasSignerApproved(p, caller), "signer has not approved this proposal")

	filtered := make([]address, 0, len(p.ApproverAddrs))
	for _, a := range p.ApproverAddrs {
		if a != caller {
			filtered = append(filtered, a)
		}
	}
	p.ApproverAddrs = filtered
	recomputeApprovals(p)

	if p.Status == StatusQueued && p.ApprovalCount < threshold {
		p.Status = StatusPending
		p.QueuedHeight = 0
		p.ExecutableAtHeight = 0
	}

	appendAudit(
		"APPROVAL_REVOKED",
		proposalID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d status=%s", p.ApprovalCount, threshold, string(p.Status)),
	)
	chain.Emit(
		"ApprovalRevoked",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approval_count", strconv.Itoa(p.ApprovalCount),
		"status", string(p.Status),
	)
}

// ExecuteAfterTimelock executes a QUEUED proposal once runtime.ChainHeight() >= ExecutableAtHeight
// and before ExpiryHeight. Re-verifies active quorum and invariants at execution time.
func ExecuteAfterTimelock(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ExecuteAfterTimelock must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusQueued, "proposal must be QUEUED to execute")

	curHeight := runtime.ChainHeight()
	require(curHeight >= p.ExecutableAtHeight, "timelock height not yet reached")
	require(curHeight < p.ExpiryHeight, "proposal expired before execution")

	// Recompute against current active signer set so rotated-out signers' votes cannot count.
	recomputeApprovals(p)
	require(p.ApprovalCount >= threshold, "active signer approvals below threshold")

	// Mark EXECUTED and update state before external banker send (Checks-Effects-Interactions).
	p.Status = StatusExecuted
	p.ResolvedHeight = curHeight

	switch p.Kind {
	case KindSpend:
		amt := p.AmountUgnot
		require(amt > 0 && amt <= committedUgnot, "insufficient committed treasury balance")
		committedUgnot = safeSubInt64(committedUgnot, amt)
		totalExecutedUgnot = safeAddInt64(totalExecutedUgnot, amt)

		appendAudit("PROPOSAL_EXECUTED", proposalID, caller, amt, "SPEND -> "+p.Recipient.String())

		realmAddr := cur.Address()
		banker_ := banker.NewBanker(banker.BankerTypeRealmSend, cur)
		require(banker_.GetCoin(realmAddr, DenomUgnot) >= amt, "realm treasury deficit")
		banker_.SendCoins(realmAddr, p.Recipient, chain.NewCoins(chain.NewCoin(DenomUgnot, amt)))

		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"recipient", p.Recipient.String(),
			"amount_ugnot", strconv.FormatInt(amt, 10),
		)

	case KindParamThreshold:
		require(
			p.NewThreshold >= 1 && p.NewThreshold <= len(signers),
			"newThreshold violates 1 <= threshold <= len(signers)",
		)
		require(
			p.NewTimelockBlocks >= MinTimelockBlocks && p.NewTimelockBlocks <= MaxTimelockBlocks,
			"newTimelockBlocks out of bounds",
		)
		threshold = p.NewThreshold
		timelockBlocks = p.NewTimelockBlocks

		appendAudit(
			"PROPOSAL_EXECUTED",
			proposalID,
			caller,
			0,
			ufmt.Sprintf("PARAM_THRESHOLD=%d timelock=%d", threshold, timelockBlocks),
		)
		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"threshold", strconv.Itoa(threshold),
			"timelock_blocks", strconv.FormatInt(timelockBlocks, 10),
		)

	case KindRotateSigner:
		if p.AddSigner != "" {
			require(!isActiveSigner(p.AddSigner), "addSigner already active at execution")
			if guardian != "" {
				require(p.AddSigner != guardian, "guardian cannot become signer")
			}
		}
		if p.RemoveSigner != "" {
			require(isActiveSigner(p.RemoveSigner), "removeSigner no longer active at execution")
		}
		validateSignerRotationInvariant(p.AddSigner, p.RemoveSigner, threshold)

		nextSigners := make([]address, 0, len(signers)+1)
		for _, s := range signers {
			if p.RemoveSigner != "" && s == p.RemoveSigner {
				continue
			}
			nextSigners = append(nextSigners, s)
		}
		if p.AddSigner != "" {
			nextSigners = append(nextSigners, p.AddSigner)
		}
		signers = nextSigners

		appendAudit(
			"PROPOSAL_EXECUTED",
			proposalID,
			caller,
			0,
			ufmt.Sprintf("ROTATE_SIGNER signers=%d threshold=%d", len(signers), threshold),
		)
		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"signer_count", strconv.Itoa(len(signers)),
			"threshold", strconv.Itoa(threshold),
		)
	}
}

// GuardianVeto allows the designated constitutional Guardian to veto a PENDING or QUEUED
// proposal, cleanly uncommitting any reserved SPEND funds back to availableUgnot.
func GuardianVeto(cur realm, proposalID uint64, reason string) {
	require(cur.Previous().IsUserCall(), "GuardianVeto must be called directly by an EOA")
	require(govInitialized, "governance not initialized")
	require(guardian != "", "no guardian configured")

	caller := cur.Previous().Address()
	require(caller == guardian, "only designated guardian can veto proposal")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "cannot veto terminal proposal")

	cleanReason := strings.TrimSpace(reason)
	require(len(cleanReason) >= 4 && len(cleanReason) <= MaxNoteLen, "veto reason must be 4..280 chars")

	p.Status = StatusVetoed
	p.VetoReason = cleanReason
	p.ResolvedHeight = runtime.ChainHeight()

	if p.Kind == KindSpend {
		committedUgnot = safeSubInt64(committedUgnot, p.AmountUgnot)
		availableUgnot = safeAddInt64(availableUgnot, p.AmountUgnot)
	}

	appendAudit("PROPOSAL_VETOED", proposalID, caller, p.AmountUgnot, cleanReason)
	chain.Emit(
		"ProposalVetoed",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"guardian", caller.String(),
		"uncommitted_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
		"reason", cleanReason,
	)
}

// ExpireProposal marks a stale PENDING or QUEUED proposal as EXPIRED once
// runtime.ChainHeight() >= ExpiryHeight, returning committed SPEND reserves to availableUgnot.
func ExpireProposal(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ExpireProposal must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "proposal is already terminal")

	curHeight := runtime.ChainHeight()
	require(curHeight >= p.ExpiryHeight, "proposal has not reached expiryHeight")

	p.Status = StatusExpired
	p.ResolvedHeight = curHeight

	if p.Kind == KindSpend {
		committedUgnot = safeSubInt64(committedUgnot, p.AmountUgnot)
		availableUgnot = safeAddInt64(availableUgnot, p.AmountUgnot)
	}

	appendAudit("PROPOSAL_EXPIRED", proposalID, caller, p.AmountUgnot, "expired and uncommitted funds")
	chain.Emit(
		"ProposalExpired",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"actor", caller.String(),
		"uncommitted_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
	)
}

// GetGovernanceConfig returns a defensive value-copied snapshot of quorum configuration.
func GetGovernanceConfig() GovernanceView {
	copied := make([]address, len(signers))
	copy(copied, signers)
	return GovernanceView{
		Initialized:    govInitialized,
		Signers:        copied,
		SignerCount:    len(copied),
		Threshold:      threshold,
		TimelockBlocks: timelockBlocks,
		Guardian:       guardian,
	}
}

// GetProposalView returns a defensive value-copied snapshot of a proposal.
func GetProposalView(proposalID uint64) ProposalView {
	p := mustGetProposal(proposalID)
	_, activeCount := computeApprovalMaskAndCount(p)
	return ProposalView{
		ID:                 p.ID,
		Kind:               p.Kind,
		Title:              p.Title,
		Summary:            p.Summary,
		Proposer:           p.Proposer,
		Recipient:          p.Recipient,
		AmountUgnot:        p.AmountUgnot,
		NewThreshold:       p.NewThreshold,
		NewTimelockBlocks:  p.NewTimelockBlocks,
		AddSigner:          p.AddSigner,
		RemoveSigner:       p.RemoveSigner,
		Status:             p.Status,
		ApprovalMask:       p.ApprovalMask,
		ApprovalCount:      p.ApprovalCount,
		ActiveApprovals:    activeCount,
		CreatedAtHeight:    p.CreatedAtHeight,
		QueuedHeight:       p.QueuedHeight,
		ExecutableAtHeight: p.ExecutableAtHeight,
		ExpiryHeight:       p.ExpiryHeight,
		ResolvedHeight:     p.ResolvedHeight,
		VetoReason:         p.VetoReason,
	}
}

// GetTreasuryStats returns a defensive value-copied accounting snapshot.
func GetTreasuryStats() TreasuryStats {
	return TreasuryStats{
		ChainID:            runtime.ChainID(),
		BlockHeight:        runtime.ChainHeight(),
		Initialized:        govInitialized,
		SignerCount:        len(signers),
		Threshold:          threshold,
		TimelockBlocks:     timelockBlocks,
		ProposalCount:      proposalsByID.Size(),
		AuditCount:         auditsBySeq.Size(),
		AvailableUgnot:     availableUgnot,
		CommittedUgnot:     committedUgnot,
		TotalFundedUgnot:   totalFundedUgnot,
		TotalExecutedUgnot: totalExecutedUgnot,
		LatestAuditDigest:  latestAuditDigest,
	}
}

// GetProposalSummary returns a deterministic single-line summary for CLI queries.
func GetProposalSummary(proposalID uint64) string {
	p := mustGetProposal(proposalID)
	_, activeCount := computeApprovalMaskAndCount(p)
	return ufmt.Sprintf(
		"Proposal #%d | %s | %s | status=%s | approvals=%d/%d | execAt=%d | expiry=%d",
		p.ID,
		string(p.Kind),
		p.Title,
		string(p.Status),
		activeCount,
		threshold,
		p.ExecutableAtHeight,
		p.ExpiryHeight,
	)
}

func isActiveSigner(addr address) bool {
	for _, s := range signers {
		if s == addr {
			return true
		}
	}
	return false
}

func hasSignerApproved(p *Proposal, addr address) bool {
	for _, a := range p.ApproverAddrs {
		if a == addr {
			return true
		}
	}
	return false
}

func computeApprovalMaskAndCount(p *Proposal) (uint64, int) {
	var mask uint64
	count := 0
	for idx, s := range signers {
		if hasSignerApproved(p, s) {
			mask |= uint64(1) << uint(idx)
			count++
		}
	}
	return mask, count
}

func recomputeApprovals(p *Proposal) {
	mask, count := computeApprovalMaskAndCount(p)
	p.ApprovalMask = mask
	p.ApprovalCount = count
}

func validateSignerRotationInvariant(addSigner address, removeSigner address, curThreshold int) {
	nextCount := len(signers)
	if addSigner != "" {
		nextCount++
	}
	if removeSigner != "" {
		nextCount--
	}
	require(nextCount >= 1 && nextCount <= MaxSigners, "resulting signer count must be 1..16")
	require(curThreshold >= 1 && curThreshold <= nextCount, "signer rotation would brick quorum: threshold exceeds remaining signers")
}

func mustGetProposal(proposalID uint64) *Proposal {
	p, ok := proposalsByID.Get(padUint64Key(proposalID)).(*Proposal)
	require(ok && p != nil, "proposal not found")
	return p
}

func appendAudit(action string, proposalID uint64, actor address, amountUgnot int64, note string) {
	seq := uint64(nextAuditSeq.Next())
	height := runtime.ChainHeight()
	prev := latestAuditDigest

	payload := ufmt.Sprintf(
		"%s|%d|%d|%s|%d|%s|%d|%s",
		prev,
		seq,
		height,
		action,
		proposalID,
		actor.String(),
		amountUgnot,
		note,
	)
	sum := sha256.Sum256([]byte(payload))
	digest := hex.EncodeToString(sum[:])

	entry := &AuditEntry{
		Seq:         seq,
		Height:      height,
		Action:      action,
		ProposalID:  proposalID,
		Actor:       actor,
		AmountUgnot: amountUgnot,
		Note:        note,
		PrevDigest:  prev,
		Digest:      digest,
	}
	auditsBySeq.Set(padUint64Key(seq), entry)
	latestAuditDigest = digest
}
