package quorumforge

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"strings"
	"testing"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
)

const (
	signer1Addr   = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")
	signer2Addr   = address("g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj")
	signer3Addr   = address("g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg")
	signer4Addr  = address("g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec")
	guardianAddr = address("g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4")
)

func realmAddr() address {
	return chain.PackageAddress("gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge")
}

func resetForTest() {
	govInitialized = false
	signers = nil
	threshold = 0
	timelockBlocks = 0
	guardian = ""
	proposalsByID = avl.NewTree()
	auditsBySeq = avl.NewTree()
	nextProposalSeq = seqid.ID(0)
	nextAuditSeq = seqid.ID(0)
	latestAuditDigest = genesisAuditDigest
	availableUgnot = 0
	committedUgnot = 0
	totalFundedUgnot = 0
	totalExecutedUgnot = 0
}

func assertPanics(t *testing.T, label string, fn func()) {
	t.Helper()
	if rec := revive(fn); rec == nil {
		t.Fatalf("expected panic for %s, but succeeded", label)
	}
}

func bootstrapMultisig(cur realm) {
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	testing.SetOriginCaller(signer1Addr)
	testing.SetOriginSend(chain.Coins{})

	csv := signer1Addr.String() + "," + signer2Addr.String() + "," + signer3Addr.String()
	InitGovernance(cross(cur), csv, 2, 25, guardianAddr.String())

	testing.SetOriginSend(chain.NewCoins(chain.NewCoin("ugnot", 5000000)))
	testing.IssueCoins(realmAddr(), chain.NewCoins(chain.NewCoin("ugnot", 5000000)))
	avail := FundTreasury(cross(cur), "Genesis Treasury Seed")
	if avail != 5000000 {
		panic("unexpected initial treasury balance")
	}
	testing.SetOriginSend(chain.Coins{})
}

func TestSpendProposalLifecycleAndTimelockBoundary(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Grant Q1 Security Audit",
		"Disburse 2,000,000 ugnot for independent Gno realm audit",
		guardianAddr.String(),
		2000000,
		0,
		0,
		"",
		"",
		expiry,
	)
	if propID != 1 {
		t.Fatalf("expected proposal ID 1, got %d", propID)
	}

	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 3000000 || stats.CommittedUgnot != 2000000 {
		t.Fatalf("unexpected reserve split after SPEND create: %+v", stats)
	}

	// Signer 1 approves (1/2 -> still PENDING)
	ApproveProposal(cross(cur), propID)
	pv := GetProposalView(propID)
	if pv.Status != StatusPending || pv.ApprovalCount != 1 {
		t.Fatalf("expected PENDING with 1 approval, got %+v", pv)
	}

	// Double-approval by Signer 1 must panic
	assertPanics(t, "double approval by same signer", func() {
		ApproveProposal(cross(cur), propID)
	})

	// Signer 2 approves -> transitions to QUEUED with ExecutableAtHeight = now + 25
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusQueued || pv.ApprovalCount != 2 {
		t.Fatalf("expected QUEUED with 2 approvals, got %+v", pv)
	}
	if pv.ExecutableAtHeight != pv.QueuedHeight+25 {
		t.Fatalf("unexpected timelock target: %+v", pv)
	}

	// Early execution at height + 24 must panic
	testing.SkipHeights(24)
	assertPanics(t, "execute 1 block before timelock", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})

	// Advance +1 block (exact timelock boundary) -> execution succeeds
	testing.SkipHeights(1)
	balBefore := banker.NewReadonlyBanker().GetCoin(guardianAddr, "ugnot")
	ExecuteAfterTimelock(cross(cur), propID)
	balAfter := banker.NewReadonlyBanker().GetCoin(guardianAddr, "ugnot")
	if balAfter-balBefore != 2000000 {
		t.Fatalf("expected recipient payout 2000000 ugnot, got %d", balAfter-balBefore)
	}

	pv = GetProposalView(propID)
	if pv.Status != StatusExecuted {
		t.Fatalf("expected EXECUTED, got %s", pv.Status)
	}
	stats = GetTreasuryStats()
	if stats.AvailableUgnot != 3000000 || stats.CommittedUgnot != 0 || stats.TotalExecutedUgnot != 2000000 {
		t.Fatalf("unexpected post-execution stats: %+v", stats)
	}

	// Anti-double-execute must panic
	assertPanics(t, "double execute proposal", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})
}

func TestGuardianVetoUncommitsFundsCleanly(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Suspicious Drain Transfer",
		"Attempt to move 4,500,000 ugnot to unverified account",
		signer4Addr.String(),
		4500000,
		0,
		0,
		"",
		"",
		expiry,
	)

	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 500000 || stats.CommittedUgnot != 4500000 {
		t.Fatalf("expected 500k available / 4.5m committed, got %+v", stats)
	}

	// Non-guardian cannot veto
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	assertPanics(t, "non-guardian veto", func() {
		GuardianVeto(cross(cur), propID, "unauthorized veto attempt")
	})

	// Guardian vetoes -> funds uncommit cleanly back to 5,000,000 available
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	GuardianVeto(cross(cur), propID, "Destination address failed multisig check")

	pv := GetProposalView(propID)
	if pv.Status != StatusVetoed {
		t.Fatalf("expected VETOED, got %s", pv.Status)
	}
	stats = GetTreasuryStats()
	if stats.AvailableUgnot != 5000000 || stats.CommittedUgnot != 0 {
		t.Fatalf("expected uncommitted funds restored to 5000000/0, got %+v", stats)
	}

	// Vetoed proposal cannot be approved or executed
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	assertPanics(t, "approve vetoed proposal", func() {
		ApproveProposal(cross(cur), propID)
	})
}

func TestRevokeApprovalDemotesQueuedProposalAndResetsTimelock(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Ecosystem Grant",
		"Fund developer tooling package",
		signer4Addr.String(),
		1000000,
		0,
		0,
		"",
		"",
		expiry,
	)

	ApproveProposal(cross(cur), propID)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), propID)

	pv := GetProposalView(propID)
	if pv.Status != StatusQueued {
		t.Fatalf("expected QUEUED, got %s", pv.Status)
	}

	// Signer 2 revokes during timelock -> demotes back to PENDING and clears ExecutableAtHeight
	RevokeApproval(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusPending || pv.ApprovalCount != 1 || pv.ExecutableAtHeight != 0 {
		t.Fatalf("expected demoted PENDING with cleared timelock, got %+v", pv)
	}

	// Cannot execute after demotion even if blocks pass
	testing.SkipHeights(30)
	assertPanics(t, "execute demoted proposal", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})

	// Signer 3 approves -> re-queues with fresh timelock
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	ApproveProposal(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusQueued || pv.ExecutableAtHeight != runtime.ChainHeight()+25 {
		t.Fatalf("expected re-queued proposal, got %+v", pv)
	}
}

func TestSignerRotationParamThresholdAndInvariants(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	// 1. Raise threshold from 2-of-3 to 3-of-3 first (so removing a signer would brick if not prevented!)
	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	pThreshold := CreateProposal(
		cross(cur),
		string(KindParamThreshold),
		"Tighten Quorum to 3-of-3",
		"Increase threshold to 3 and timelock to 10 blocks",
		"",
		0,
		3,
		10,
		"",
		"",
		expiry,
	)
	ApproveProposal(cross(cur), pThreshold)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), pThreshold)

	testing.SkipHeights(25)
	ExecuteAfterTimelock(cross(cur), pThreshold)

	cfg := GetGovernanceConfig()
	if cfg.Threshold != 3 || cfg.TimelockBlocks != 10 {
		t.Fatalf("expected 3/10 config, got %+v", cfg)
	}

	// 2. Trying to propose removing Signer 3 without replacement when threshold=3 & len=3 MUST panic!
	expiry = runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	assertPanics(t, "remove signer below threshold", func() {
		CreateProposal(
			cross(cur),
			string(KindRotateSigner),
			"Brick Governance",
			"Should abort because 3 > 2 remaining signers",
			"",
			0,
			0,
			0,
			"",
			signer3Addr.String(),
			expiry,
		)
	})

	// 3. Atomic swap: add Signer 4 while removing Signer 3 preserves len=3 >= threshold=3
	pRotate := CreateProposal(
		cross(cur),
		string(KindRotateSigner),
		"Rotate Signer 3 -> Signer 4",
		"Atomic council seat rotation preserving 3-of-3 quorum",
		"",
		0,
		0,
		0,
		signer4Addr.String(),
		signer3Addr.String(),
		expiry,
	)
	ApproveProposal(cross(cur), pRotate)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), pRotate)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	ApproveProposal(cross(cur), pRotate)

	testing.SkipHeights(10)
	ExecuteAfterTimelock(cross(cur), pRotate)

	cfg = GetGovernanceConfig()
	if cfg.SignerCount != 3 || cfg.Threshold != 3 {
		t.Fatalf("unexpected rotated config: %+v", cfg)
	}

	// Old Signer 3 can no longer propose
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	assertPanics(t, "removed signer creating proposal", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"Removed Signer Attempt",
			"Should reject removed signer",
			signer4Addr.String(),
			1000,
			0,
			0,
			"",
			"",
			runtime.ChainHeight()+100,
		)
	})
}

func TestCodeRealmMITMAbortsExpireAndRenderRoutes(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	// 1. CodeRealm MITM cannot spoof FundTreasury or CreateProposal
	testing.SetRealm(testing.NewCodeRealm("gno.land/r/evil/mitm"))
	testing.SetOriginSend(chain.NewCoins(chain.NewCoin("ugnot", 1000000)))
	assertPanics(t, "CodeRealm FundTreasury", func() {
		FundTreasury(cross(cur), "spoofed funding")
	})
	testing.SetOriginSend(chain.Coins{})
	assertPanics(t, "CodeRealm CreateProposal", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"MITM Proposal",
			"Should abort at IsUserCall",
			signer4Addr.String(),
			1000,
			0,
			0,
			"",
			"",
			runtime.ChainHeight()+100,
		)
	})

	// 2. Concurrent oversubscription & expiry reclaim
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	expiry := runtime.ChainHeight() + 60
	p1 := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Reserve Half Treasury",
		"Commit 3,000,000 ugnot from 5,000,000 available",
		signer4Addr.String(),
		3000000,
		0,
		0,
		"",
		"",
		expiry,
	)
	assertPanics(t, "oversubscribe available treasury", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"Double Spend Attempt",
			"Tries to commit another 3,000,000 ugnot when only 2,000,000 available",
			signer4Addr.String(),
			3000000,
			0,
			0,
			"",
			"",
			expiry,
		)
	})

	// Skip past expiry -> ExpireProposal uncommits 3,000,000 back to available
	testing.SkipHeights(60)
	ExpireProposal(cross(cur), p1)
	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 5000000 || stats.CommittedUgnot != 0 {
		t.Fatalf("expected expired proposal funds restored, got %+v", stats)
	}

	// 3. Render routes verification
	home := Render("")
	if !strings.Contains(home, "QuorumForge") || !strings.Contains(home, "Reserve Half Treasury") {
		t.Fatalf("unexpected Render home output")
	}
	propView := Render("proposal/1")
	if !strings.Contains(propView, "EXPIRED") || !strings.Contains(propView, "Signer Approval Matrix") {
		t.Fatalf("unexpected Render proposal/1 output")
	}
	signersView := Render("signers")
	if !strings.Contains(signersView, guardianAddr.String()) {
		t.Fatalf("expected Render signers to include guardian")
	}
	auditView := Render("audit")
	if !strings.Contains(auditView, "PROPOSAL_EXPIRED") {
		t.Fatalf("expected Render audit to include PROPOSAL_EXPIRED")
	}
	safetyView := Render("safety")
	if !strings.Contains(safetyView, "IsUserCall()") {
		t.Fatalf("expected Render safety to include IsUserCall()")
	}
	notFound := Render("unknown/route")
	if !strings.Contains(notFound, "404") {
		t.Fatalf("expected 404 for unknown route")
	}
}
