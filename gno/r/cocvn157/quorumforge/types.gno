package quorumforge

import "strconv"

const (
	DenomUgnot              = "ugnot"
	MaxSigners              = 16
	MaxTitleLen             = 96
	MaxSummaryLen           = 512
	MaxNoteLen              = 280
	MinTimelockBlocks int64 = 1
	MaxTimelockBlocks int64 = 1000000
	MaxInt64          int64 = 1<<63 - 1
)

type ProposalKind string

const (
	KindSpend          ProposalKind = "SPEND"
	KindParamThreshold ProposalKind = "PARAM_THRESHOLD"
	KindRotateSigner   ProposalKind = "ROTATE_SIGNER"
)

type ProposalStatus string

const (
	StatusPending  ProposalStatus = "PENDING"
	StatusQueued   ProposalStatus = "QUEUED"
	StatusExecuted ProposalStatus = "EXECUTED"
	StatusVetoed   ProposalStatus = "VETOED"
	StatusExpired  ProposalStatus = "EXPIRED"
)

type Proposal struct {
	ID                 uint64
	Kind               ProposalKind
	Title              string
	Summary            string
	Proposer           address
	Recipient          address
	AmountUgnot        int64
	NewThreshold       int
	NewTimelockBlocks  int64
	AddSigner          address
	RemoveSigner       address
	Status             ProposalStatus
	ApprovalMask       uint64
	ApprovalCount      int
	CreatedAtHeight    int64
	QueuedHeight       int64
	ExecutableAtHeight int64
	ExpiryHeight       int64
	ResolvedHeight     int64
	VetoReason         string
	ApproverAddrs      []address
}

type AuditEntry struct {
	Seq         uint64
	Height      int64
	Action      string
	ProposalID  uint64
	Actor       address
	AmountUgnot int64
	Note        string
	PrevDigest  string
	Digest      string
}

// GovernanceView is an immutable value-copied snapshot of quorum configuration.
type GovernanceView struct {
	Initialized    bool
	Signers        []address
	SignerCount    int
	Threshold      int
	TimelockBlocks int64
	Guardian       address
}

// ProposalView is an immutable value-copied snapshot of a governance proposal.
type ProposalView struct {
	ID                 uint64
	Kind               ProposalKind
	Title              string
	Summary            string
	Proposer           address
	Recipient          address
	AmountUgnot        int64
	NewThreshold       int
	NewTimelockBlocks  int64
	AddSigner          address
	RemoveSigner       address
	Status             ProposalStatus
	ApprovalMask       uint64
	ApprovalCount      int
	ActiveApprovals    int
	CreatedAtHeight    int64
	QueuedHeight       int64
	ExecutableAtHeight int64
	ExpiryHeight       int64
	ResolvedHeight     int64
	VetoReason         string
}

// TreasuryStats is an immutable aggregate snapshot of realm accounting and audit state.
type TreasuryStats struct {
	ChainID           string
	BlockHeight       int64
	Initialized       bool
	SignerCount       int
	Threshold         int
	TimelockBlocks    int64
	ProposalCount     int
	AuditCount        int
	AvailableUgnot    int64
	CommittedUgnot    int64
	TotalFundedUgnot  int64
	TotalExecutedUgnot int64
	LatestAuditDigest string
}

func padUint64Key(id uint64) string {
	raw := strconv.FormatUint(id, 10)
	if len(raw) >= 20 {
		return raw
	}
	zeros := "00000000000000000000"
	return zeros[:20-len(raw)] + raw
}

func safeAddInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative ugnot amount not permitted")
	}
	if a > MaxInt64-b {
		panic("int64 overflow in ugnot accounting")
	}
	return a + b
}

func safeSubInt64(a, b int64) int64 {
	if b < 0 || a < b {
		panic("int64 underflow in ugnot accounting")
	}
	return a - b
}

func require(cond bool, msg string) {
	if !cond {
		panic(msg)
	}
}
