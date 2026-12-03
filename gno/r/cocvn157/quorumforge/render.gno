package quorumforge

import (
	"chain/runtime"
	"strconv"
	"strings"

	"gno.land/p/nt/ufmt/v0"
)

// Render serves deterministic gnoweb markdown views for:
//   - "" or "/"         : Treasury Reserves, Quorum Config & Proposals Ledger
//   - "proposal/<id>"   : Proposal detail, approval bitmap & timelock countdown
//   - "signers"         : Active constitutional signers & Guardian authority
//   - "audit"           : Tamper-evident SHA-256 chained governance ledger
//   - "safety"          : Security invariants & threat-class matrix
func Render(path string) string {
	clean := strings.Trim(strings.TrimSpace(path), "/")
	if clean == "" {
		return renderHome()
	}

	parts := strings.Split(clean, "/")
	switch {
	case len(parts) == 2 && parts[0] == "proposal":
		id, err := strconv.ParseUint(parts[1], 10, 64)
		if err != nil || id == 0 {
			return "# 404 — Invalid Proposal ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:proposal/<id>`."
		}
		return renderProposal(id)
	case len(parts) == 1 && parts[0] == "signers":
		return renderSigners()
	case len(parts) == 1 && parts[0] == "audit":
		return renderAudit()
	case len(parts) == 1 && parts[0] == "safety":
		return renderSafety()
	default:
		return "# 404 — Route Not Found\n\nAvailable routes: `/`, `proposal/<id>`, `signers`, `audit`, `safety`."
	}
}

func renderHome() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional M-of-N Multisig & Timelock Realm\n\n")
	sb.WriteString("Deterministic M-of-N governance, block-height timelock queue, Guardian Veto, reserve commitment accounting, and chained SHA-256 audit log on Gno.land.\n\n")

	quorumStr := "_Uninitialized_"
	if govInitialized {
		quorumStr = ufmt.Sprintf("`%d-of-%d` (Timelock `%d blks`)", threshold, len(signers), timelockBlocks)
	}

	sb.WriteString("| Metric | Value |\n")
	sb.WriteString("|---|---|\n")
	sb.WriteString(ufmt.Sprintf("| Chain / Height | `%s` @ `#%d` |\n", runtime.ChainID(), runtime.ChainHeight()))
	sb.WriteString(ufmt.Sprintf("| Quorum Config | %s |\n", quorumStr))
	sb.WriteString(ufmt.Sprintf("| Available Reserve | `%d ugnot` |\n", availableUgnot))
	sb.WriteString(ufmt.Sprintf("| Committed Reserve | `%d ugnot` |\n", committedUgnot))
	sb.WriteString(ufmt.Sprintf("| Total Funded / Executed | `%d / %d ugnot` |\n", totalFundedUgnot, totalExecutedUgnot))
	sb.WriteString(ufmt.Sprintf("| Audit Chain Head | `%s` |\n\n", shortDigest(latestAuditDigest)))

	sb.WriteString("## Navigation\n\n")
	sb.WriteString("- [Constitutional Signers (:signers)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:signers)\n")
	sb.WriteString("- [Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:audit)\n")
	sb.WriteString("- [Security Invariants (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:safety)\n\n")

	sb.WriteString("## Governance Proposals\n\n")
	if proposalsByID.Size() == 0 {
		sb.WriteString("_No proposals submitted yet. Active signers can call `CreateProposal` once treasury is funded._\n")
		return sb.String()
	}

	sb.WriteString("| ID | Kind | Title | Status | Approvals | Exec Height | Detail |\n")
	sb.WriteString("|---|---|---|---|---|---|---|\n")
	proposalsByID.ReverseIterate("", "", func(_ string, val any) bool {
		p := val.(*Proposal)
		_, activeCount := computeApprovalMaskAndCount(p)
		execCol := "-"
		if p.ExecutableAtHeight > 0 {
			execCol = ufmt.Sprintf("#%d", p.ExecutableAtHeight)
		}
		sb.WriteString(ufmt.Sprintf(
			"| #%d | `%s` | %s | `%s` | %d/%d | %s | [Inspect](:proposal/%d) |\n",
			p.ID,
			string(p.Kind),
			p.Title,
			string(p.Status),
			activeCount,
			threshold,
			execCol,
			p.ID,
		))
		return false
	})

	sb.WriteString("\n## Recent Audit Trail\n\n")
	sb.WriteString(renderAuditTable(5))
	return sb.String()
}

func renderProposal(id uint64) string {
	p, ok := proposalsByID.Get(padUint64Key(id)).(*Proposal)
	if !ok || p == nil {
		return ufmt.Sprintf("# 404 — Proposal #%d Not Found\n\n[Back to QuorumForge](:)", id)
	}

	mask, activeCount := computeApprovalMaskAndCount(p)
	curHeight := runtime.ChainHeight()

	var sb strings.Builder
	sb.WriteString(ufmt.Sprintf("# Proposal #%d — %s\n\n", p.ID, p.Title))
	sb.WriteString(p.Summary + "\n\n")

	sb.WriteString("| Field | Value |\n")
	sb.WriteString("|---|---|\n")
	sb.WriteString(ufmt.Sprintf("| Kind | `%s` |\n", string(p.Kind)))
	sb.WriteString(ufmt.Sprintf("| Status | `%s` |\n", string(p.Status)))
	sb.WriteString(ufmt.Sprintf("| Proposer | `%s` |\n", p.Proposer.String()))
	sb.WriteString(ufmt.Sprintf("| Active Approvals | `%d / %d` (mask `0x%x`) |\n", activeCount, threshold, mask))
	sb.WriteString(ufmt.Sprintf("| Created / Expiry Block | `#%d -> #%d` |\n", p.CreatedAtHeight, p.ExpiryHeight))

	if p.QueuedHeight > 0 {
		remaining := p.ExecutableAtHeight - curHeight
		if remaining < 0 {
			remaining = 0
		}
		sb.WriteString(ufmt.Sprintf("| Queued / Executable Block | `#%d -> #%d` (`%d blks remaining`) |\n", p.QueuedHeight, p.ExecutableAtHeight, remaining))
	}

	switch p.Kind {
	case KindSpend:
		sb.WriteString(ufmt.Sprintf("| Recipient | `%s` |\n", p.Recipient.String()))
		sb.WriteString(ufmt.Sprintf("| Committed Amount | `%d ugnot` |\n", p.AmountUgnot))
	case KindParamThreshold:
		sb.WriteString(ufmt.Sprintf("| Proposed Threshold | `%d` |\n", p.NewThreshold))
		sb.WriteString(ufmt.Sprintf("| Proposed Timelock | `%d blocks` |\n", p.NewTimelockBlocks))
	case KindRotateSigner:
		addStr := "_none_"
		if p.AddSigner != "" {
			addStr = "`" + p.AddSigner.String() + "`"
		}
		remStr := "_none_"
		if p.RemoveSigner != "" {
			remStr = "`" + p.RemoveSigner.String() + "`"
		}
		sb.WriteString(ufmt.Sprintf("| Add Signer | %s |\n", addStr))
		sb.WriteString(ufmt.Sprintf("| Remove Signer | %s |\n", remStr))
	}

	if p.VetoReason != "" {
		sb.WriteString(ufmt.Sprintf("| Guardian Veto Reason | %s |\n", p.VetoReason))
	}

	sb.WriteString("\n## Signer Approval Matrix\n\n")
	sb.WriteString("| Slot | Signer Address | Bit | Vote |\n")
	sb.WriteString("|---|---|---|---|\n")
	for idx, s := range signers {
		voted := "PENDING"
		if hasSignerApproved(p, s) {
			voted = "APPROVED"
		}
		sb.WriteString(ufmt.Sprintf("| #%d | `%s` | `1<<%d` | `%s` |\n", idx, s.String(), idx, voted))
	}

	sb.WriteString("\n[Back to Ledger](:) · [Signers](:signers) · [Audit](:audit)\n")
	return sb.String()
}

func renderSigners() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional Signers & Guardian\n\n")
	if !govInitialized {
		sb.WriteString("_Governance has not been initialized yet._\n\n[Back to Ledger](:)\n")
		return sb.String()
	}

	guardStr := "_Disabled_"
	if guardian != "" {
		guardStr = "`" + guardian.String() + "`"
	}

	sb.WriteString(ufmt.Sprintf("- **Quorum Rule:** `%d-of-%d` (`1 <= threshold <= len(signers)`)\n", threshold, len(signers)))
	sb.WriteString(ufmt.Sprintf("- **Timelock Window:** `%d` blocks\n", timelockBlocks))
	sb.WriteString(ufmt.Sprintf("- **Guardian Veto:** %s\n\n", guardStr))

	sb.WriteString("| Slot | Address | Bitmask |\n")
	sb.WriteString("|---|---|---|\n")
	for idx, s := range signers {
		sb.WriteString(ufmt.Sprintf("| #%d | `%s` | `0x%x` |\n", idx, s.String(), uint64(1)<<uint(idx)))
	}

	sb.WriteString("\n[Back to Ledger](:) · [Security Invariants](:safety)\n")
	return sb.String()
}

func renderAudit() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Tamper-Evident Governance Audit Ledger\n\n")
	sb.WriteString(ufmt.Sprintf("Chain head digest: `%s`\n\n", latestAuditDigest))
	sb.WriteString(renderAuditTable(50))
	sb.WriteString("\n[Back to Ledger](:)\n")
	return sb.String()
}

func renderAuditTable(limit int) string {
	if auditsBySeq.Size() == 0 {
		return "_No audit entries recorded._\n"
	}
	var sb strings.Builder
	sb.WriteString("| Seq | Block | Action | Proposal | Actor | Amount | Digest |\n")
	sb.WriteString("|---|---|---|---|---|---|---|\n")
	count := 0
	auditsBySeq.ReverseIterate("", "", func(_ string, val any) bool {
		e := val.(*AuditEntry)
		sb.WriteString(ufmt.Sprintf(
			"| #%d | %d | `%s` | #%d | `%s` | %d | `%s` |\n",
			e.Seq,
			e.Height,
			e.Action,
			e.ProposalID,
			shortAddr(e.Actor),
			e.AmountUgnot,
			shortDigest(e.Digest),
		))
		count++
		return count >= limit
	})
	return sb.String()
}

func renderSafety() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional Security Invariants\n\n")
	sb.WriteString("1. **EOA Payment Boundary (`IsUserCall()` + `OriginSend()`):** All state-mutating crossing functions reject intermediate `CodeRealm` callers and `MsgRun` scripts before inspecting `unsafe.OriginSend()`.\n")
	sb.WriteString("2. **Reserve Commitment & No Double-Spend:** `SPEND` proposals move `amountUgnot` from `availableUgnot` into `committedUgnot` at creation, preventing concurrent proposals from oversubscribing treasury funds.\n")
	sb.WriteString("3. **Block-Height Timelock Queue:** Reaching `threshold` moves a proposal to `QUEUED` and locks execution until `runtime.ChainHeight() >= QueuedHeight + timelockBlocks`.\n")
	sb.WriteString("4. **Non-Bricking Quorum Invariant (`1 <= threshold <= len(signers)`):** Enforced at `InitGovernance`, `PARAM_THRESHOLD`, and both creation and execution of `ROTATE_SIGNER` proposals.\n")
	sb.WriteString("5. **Guardian Veto & Expiry Uncommitment:** Vetoed or expired `SPEND` proposals atomically release `committedUgnot` back to `availableUgnot`.\n")
	sb.WriteString("6. **Checks-Effects-Interactions & Value Snapshots:** Proposal status, reserves, and SHA-256 audit entries commit before `banker.SendCoins`; getters return defensive value copies.\n\n")
	sb.WriteString("[Back to Ledger](:)\n")
	return sb.String()
}

func shortDigest(d string) string {
	if len(d) <= 16 {
		return d
	}
	return d[:10] + "..." + d[len(d)-6:]
}

func shortAddr(a address) string {
	s := a.String()
	if len(s) <= 14 {
		return s
	}
	return s[:8] + "..." + s[len(s)-4:]
}
