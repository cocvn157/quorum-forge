import { describe, expect, it } from 'vitest';
import { isValidGnoAddress } from '../engine/bech32';
import { sha256Hex } from '../engine/sha256';
import {
  DEMO_ACTORS,
  MAX_INT64,
  RealmPanicError,
  approveProposal,
  computeApprovalMaskAndCount,
  createEmptyRealm,
  createProposal,
  createSeededQuorumRealm,
  executeAfterTimelock,
  expireProposal,
  fundTreasury,
  getTreasuryStats,
  guardianVeto,
  initGovernance,
  renderMarkdown,
  revokeApproval,
  safeAddInt64,
  safeSubInt64,
  skipHeights,
  verifyAuditChain,
} from '../engine/quorumRealm';
import {
  DEFAULT_KEY_NAME,
  DEFAULT_NAMESPACE,
  buildAddPkgCommand,
  buildCallCommand,
  buildGnowebUrl,
  buildPkgPath,
  buildQueryRenderCommand,
  exportAuditProofJson,
} from '../engine/gnokeyCli';

const S1 = DEMO_ACTORS[0].address;
const S2 = DEMO_ACTORS[1].address;
const S3 = DEMO_ACTORS[2].address;
const GUARD = DEMO_ACTORS[3].address;
const CAND = DEMO_ACTORS[4].address;
const EVIL = DEMO_ACTORS[5];

function setupBootstrapped(treasuryUgnot = 5_000_000n) {
  let st = createEmptyRealm('onyx-1', 1000n);
  st = initGovernance(
    st,
    { address: S1, isUserCall: true },
    `${S1},${S2},${S3}`,
    2,
    25n,
    GUARD
  );
  if (treasuryUgnot > 0n) {
    st = fundTreasury(
      st,
      { address: S1, isUserCall: true, originSendUgnot: treasuryUgnot },
      'Test treasury seed'
    ).state;
  }
  return st;
}

describe('Bech32 & SHA-256 Primitives', () => {
  it('1. accepts valid Gno g1 addresses', () => {
    expect(isValidGnoAddress(S1)).toBe(true);
    expect(isValidGnoAddress(S2)).toBe(true);
    expect(isValidGnoAddress(GUARD)).toBe(true);
  });

  it('2. rejects malformed or bad-checksum addresses', () => {
    expect(isValidGnoAddress('g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf5')).toBe(false);
    expect(isValidGnoAddress('cosmos1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4')).toBe(false);
    expect(isValidGnoAddress('g1short')).toBe(false);
  });

  it('3. computes standard SHA-256 hex digest matching crypto/sha256', () => {
    expect(sha256Hex('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    );
  });
});

describe('Overflow-Safe int64 Arithmetic', () => {
  it('4. safeAddInt64 adds valid non-negative int64 values', () => {
    expect(safeAddInt64(100n, 250n)).toBe(350n);
  });

  it('5. safeAddInt64 panics on negative inputs or int64 overflow', () => {
    expect(() => safeAddInt64(-1n, 10n)).toThrow(RealmPanicError);
    expect(() => safeAddInt64(MAX_INT64, 1n)).toThrow(RealmPanicError);
  });

  it('6. safeSubInt64 panics on underflow or negative subtrahend', () => {
    expect(() => safeSubInt64(10n, 11n)).toThrow(RealmPanicError);
    expect(() => safeSubInt64(10n, -1n)).toThrow(RealmPanicError);
    expect(safeSubInt64(500n, 200n)).toBe(300n);
  });
});

describe('InitGovernance & FundTreasury Guards', () => {
  it('7. rejects CodeRealm caller on InitGovernance', () => {
    const st = createEmptyRealm();
    expect(() =>
      initGovernance(st, EVIL, `${S1},${S2}`, 2, 10n, GUARD)
    ).toThrow(/IsUserCall|EOA/);
  });

  it('8. rejects duplicate signers in InitGovernance', () => {
    const st = createEmptyRealm();
    expect(() =>
      initGovernance(st, { address: S1, isUserCall: true }, `${S1},${S1}`, 1, 10n, GUARD)
    ).toThrow(/duplicate signer/);
  });

  it('9. enforces 1 <= threshold <= len(signers)', () => {
    const st = createEmptyRealm();
    expect(() =>
      initGovernance(st, { address: S1, isUserCall: true }, `${S1},${S2}`, 0, 10n, GUARD)
    ).toThrow(/threshold/);
    expect(() =>
      initGovernance(st, { address: S1, isUserCall: true }, `${S1},${S2}`, 3, 10n, GUARD)
    ).toThrow(/threshold/);
  });

  it('10. enforces guardian distinct from signers', () => {
    const st = createEmptyRealm();
    expect(() =>
      initGovernance(st, { address: S1, isUserCall: true }, `${S1},${S2}`, 2, 10n, S2)
    ).toThrow(/guardian must be distinct/);
  });

  it('11. rejects re-initialization after InitGovernance succeeds', () => {
    const st = setupBootstrapped(0n);
    expect(() =>
      initGovernance(st, { address: S1, isUserCall: true }, `${S1},${S2}`, 1, 10n, GUARD)
    ).toThrow(/already initialized/);
  });

  it('12. rejects FundTreasury from CodeRealm or with 0 ugnot', () => {
    const st = setupBootstrapped(0n);
    expect(() =>
      fundTreasury(st, { ...EVIL, originSendUgnot: 1000n }, 'mitm')
    ).toThrow(/EOA/);
    expect(() =>
      fundTreasury(st, { address: S1, isUserCall: true, originSendUgnot: 0n }, 'empty')
    ).toThrow(/positive ugnot/);
  });

  it('13. FundTreasury credits availableUgnot and totalFundedUgnot', () => {
    const st = setupBootstrapped(0n);
    const res = fundTreasury(
      st,
      { address: S2, isUserCall: true, originSendUgnot: 2_500_000n },
      'Grant pool'
    );
    expect(res.availableUgnot).toBe(2_500_000n);
    const stats = getTreasuryStats(res.state);
    expect(stats.totalFundedUgnot).toBe(2_500_000n);
    expect(stats.realmTreasuryBalance).toBe(2_500_000n);
  });
});

describe('CreateProposal & Reserve Commitment', () => {
  it('14. rejects non-signer CreateProposal', () => {
    const st = setupBootstrapped();
    expect(() =>
      createProposal(
        st,
        { address: CAND, isUserCall: true },
        {
          kind: 'SPEND',
          title: 'Unauthorized',
          summary: 'Non-signer attempt',
          recipientStr: CAND,
          amountUgnot: 100_000n,
          expiryHeight: 1500n,
        }
      )
    ).toThrow(/only active signer/);
  });

  it('15. rejects expiryHeight <= blockHeight + timelockBlocks', () => {
    const st = setupBootstrapped();
    expect(() =>
      createProposal(
        st,
        { address: S1, isUserCall: true },
        {
          kind: 'SPEND',
          title: 'Too Short Expiry',
          summary: 'Expires before timelock could complete',
          recipientStr: CAND,
          amountUgnot: 100_000n,
          expiryHeight: 1025n,
        }
      )
    ).toThrow(/expiryHeight/);
  });

  it('16. SPEND commits availableUgnot -> committedUgnot immediately', () => {
    const st = setupBootstrapped(5_000_000n);
    const { state, proposalId } = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Security Audit',
        summary: 'Audit reserve commitment test',
        recipientStr: CAND,
        amountUgnot: 3_000_000n,
        expiryHeight: 1500n,
      }
    );
    expect(proposalId).toBe(1);
    expect(state.availableUgnot).toBe(2_000_000n);
    expect(state.committedUgnot).toBe(3_000_000n);
  });

  it('17. prevents concurrent SPEND proposals from oversubscribing treasury', () => {
    let st = setupBootstrapped(5_000_000n);
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Proposal A',
        summary: 'Locks 3M of 5M',
        recipientStr: CAND,
        amountUgnot: 3_000_000n,
        expiryHeight: 1500n,
      }
    ).state;

    expect(() =>
      createProposal(
        st,
        { address: S2, isUserCall: true },
        {
          kind: 'SPEND',
          title: 'Proposal B',
          summary: 'Tries to lock another 3M',
          recipientStr: CAND,
          amountUgnot: 3_000_000n,
          expiryHeight: 1500n,
        }
      )
    ).toThrow(/insufficient available treasury/);
  });

  it('18. rejects invalid SPEND recipient address', () => {
    const st = setupBootstrapped();
    expect(() =>
      createProposal(
        st,
        { address: S1, isUserCall: true },
        {
          kind: 'SPEND',
          title: 'Bad Recipient',
          summary: 'Invalid bech32 checksum',
          recipientStr: 'g1badaddress',
          amountUgnot: 100n,
          expiryHeight: 1500n,
        }
      )
    ).toThrow(/valid recipient/);
  });
});

describe('Approvals, Bitmap & Timelock Queue', () => {
  it('19. tracks signer approval bitmap bits accurately', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Bitmask Check',
        summary: 'Verify 1<<idx approval mask',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;

    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    expect(st.proposals[0].approvalMask).toBe(1n);
    expect(st.proposals[0].status).toBe('PENDING');

    st = approveProposal(st, { address: S3, isUserCall: true }, 1);
    expect(st.proposals[0].approvalMask).toBe(5n); // bit 0 + bit 2
    expect(st.proposals[0].status).toBe('QUEUED');
    expect(st.proposals[0].executableAtHeight).toBe(1025n);
  });

  it('20. aborts double-approval by same signer', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'No Double Vote',
        summary: 'Signer cannot approve twice',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    expect(() => approveProposal(st, { address: S1, isUserCall: true }, 1)).toThrow(
      /already approved/
    );
  });

  it('21. aborts approval by non-signer or guardian', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Signer Only',
        summary: 'Guardian cannot sign proposals',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;
    expect(() => approveProposal(st, { address: GUARD, isUserCall: true }, 1)).toThrow(
      /only active signer/
    );
  });

  it('22. RevokeApproval demotes QUEUED -> PENDING and clears timelock', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Revoke Demotion',
        summary: 'Pull emergency brake during timelock',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    expect(st.proposals[0].status).toBe('QUEUED');

    st = revokeApproval(st, { address: S2, isUserCall: true }, 1);
    expect(st.proposals[0].status).toBe('PENDING');
    expect(st.proposals[0].approvalCount).toBe(1);
    expect(st.proposals[0].executableAtHeight).toBe(0n);
  });

  it('23. RevokeApproval panics if signer had not approved', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Revoke Unvoted',
        summary: 'Cannot revoke absent vote',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;
    expect(() => revokeApproval(st, { address: S2, isUserCall: true }, 1)).toThrow(
      /has not approved/
    );
  });
});

describe('ExecuteAfterTimelock Boundaries & Payouts', () => {
  it('24. panics 1 block before timelock and succeeds at exact boundary', () => {
    let st = setupBootstrapped(5_000_000n);
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Timelock Boundary',
        summary: 'Exact block boundary verification',
        recipientStr: CAND,
        amountUgnot: 2_000_000n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);

    st = skipHeights(st, 24n);
    expect(() => executeAfterTimelock(st, { address: S1, isUserCall: true }, 1)).toThrow(
      /timelock height not yet reached/
    );

    st = skipHeights(st, 1n);
    st = executeAfterTimelock(st, { address: CAND, isUserCall: true }, 1);
    expect(st.proposals[0].status).toBe('EXECUTED');
    expect(st.committedUgnot).toBe(0n);
    expect(st.availableUgnot).toBe(3_000_000n);
    expect(st.totalExecutedUgnot).toBe(2_000_000n);
    expect(st.realmTreasuryBalance).toBe(3_000_000n);
    expect(st.recipientBalances[CAND]).toBe(2_000_000n);
  });

  it('25. aborts double execution of an EXECUTED proposal', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Single Execute',
        summary: 'Cannot replay execution',
        recipientStr: CAND,
        amountUgnot: 1_000_000n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 25n);
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    expect(() => executeAfterTimelock(st, { address: S1, isUserCall: true }, 1)).toThrow(
      /must be QUEUED/
    );
  });

  it('26. aborts execution if proposal expired before execution', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Expired Execution',
        summary: 'Cannot execute after expiryHeight',
        recipientStr: CAND,
        amountUgnot: 1_000_000n,
        expiryHeight: 1030n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 30n);
    expect(() => executeAfterTimelock(st, { address: S1, isUserCall: true }, 1)).toThrow(
      /expired before execution/
    );
  });
});

describe('Parameter Updates & Signer Rotation Invariants', () => {
  it('27. PARAM_THRESHOLD updates quorum threshold and timelock', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'PARAM_THRESHOLD',
        title: 'Raise Threshold to 3-of-3',
        summary: 'Require unanimous approval and 10-block timelock',
        newThreshold: 3,
        newTimelockBlocks: 10n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 25n);
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    expect(st.threshold).toBe(3);
    expect(st.timelockBlocks).toBe(10n);
  });

  it('28. prevents removing a signer if remaining count < threshold (anti-brick)', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'PARAM_THRESHOLD',
        title: '3-of-3 Lock',
        summary: 'Set threshold=3',
        newThreshold: 3,
        newTimelockBlocks: 10n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 25n);
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    expect(() =>
      createProposal(
        st,
        { address: S1, isUserCall: true },
        {
          kind: 'ROTATE_SIGNER',
          title: 'Brick Removal',
          summary: 'Would leave 2 signers with threshold 3',
          removeSignerStr: S3,
          expiryHeight: 1600n,
        }
      )
    ).toThrow(/brick quorum/);
  });

  it('29. atomic ROTATE_SIGNER swaps S3 -> CAND preserving 3-of-3 quorum', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'ROTATE_SIGNER',
        title: 'Swap S3 -> S4',
        summary: 'Rotate signer seat cleanly',
        addSignerStr: CAND,
        removeSignerStr: S3,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 25n);
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    expect(st.signers).toEqual([S1, S2, CAND]);
    expect(() =>
      createProposal(
        st,
        { address: S3, isUserCall: true },
        {
          kind: 'SPEND',
          title: 'Old Signer',
          summary: 'S3 should no longer be active',
          recipientStr: S3,
          amountUgnot: 100n,
          expiryHeight: 1600n,
        }
      )
    ).toThrow(/only active signer/);
  });

  it('30. rejects adding guardian as signer via ROTATE_SIGNER', () => {
    const st = setupBootstrapped();
    expect(() =>
      createProposal(
        st,
        { address: S1, isUserCall: true },
        {
          kind: 'ROTATE_SIGNER',
          title: 'Merge Roles',
          summary: 'Guardian cannot hold signer seat',
          addSignerStr: GUARD,
          expiryHeight: 1500n,
        }
      )
    ).toThrow(/guardian cannot be added/);
  });

  it('31. stale approval from rotated-out signer is excluded at execution check', () => {
    let st = setupBootstrapped();
    // Create Prop 1 (rotate out S3) and Prop 2 (spend approved by S2 + S3)
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'ROTATE_SIGNER',
        title: 'Remove S3',
        summary: 'Drop S3 from 3-signer council (2-of-2 remains valid)',
        removeSignerStr: S3,
        expiryHeight: 1500n,
      }
    ).state;
    st = createProposal(
      st,
      { address: S2, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Spend Using S3 Vote',
        summary: 'S3 votes before being removed',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;

    // Queue both
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 2);
    st = approveProposal(st, { address: S3, isUserCall: true }, 2);

    st = skipHeights(st, 25n);
    // Execute rotation #1 -> S3 is removed
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    // Executing #2 now fails because S3 is no longer active, leaving only 1 active approval!
    expect(() => executeAfterTimelock(st, { address: S1, isUserCall: true }, 2)).toThrow(
      /active signer approvals below threshold/
    );
  });
});

describe('Guardian Veto & Proposal Expiry Uncommitment', () => {
  it('32. rejects GuardianVeto from non-guardian signer', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Drain Test',
        summary: 'Test guardian check',
        recipientStr: CAND,
        amountUgnot: 1_000_000n,
        expiryHeight: 1500n,
      }
    ).state;
    expect(() =>
      guardianVeto(st, { address: S1, isUserCall: true }, 1, 'signer cannot veto')
    ).toThrow(/only designated guardian/);
  });

  it('33. GuardianVeto uncommits SPEND funds back to availableUgnot', () => {
    let st = setupBootstrapped(5_000_000n);
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Suspicious Transfer',
        summary: 'Should be vetoed',
        recipientStr: CAND,
        amountUgnot: 4_000_000n,
        expiryHeight: 1500n,
      }
    ).state;
    expect(st.availableUgnot).toBe(1_000_000n);
    expect(st.committedUgnot).toBe(4_000_000n);

    st = guardianVeto(st, { address: GUARD, isUserCall: true }, 1, 'Unverified recipient');
    expect(st.proposals[0].status).toBe('VETOED');
    expect(st.availableUgnot).toBe(5_000_000n);
    expect(st.committedUgnot).toBe(0n);
  });

  it('34. cannot veto an already EXECUTED proposal', () => {
    let st = setupBootstrapped();
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Executed Item',
        summary: 'Already settled',
        recipientStr: CAND,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }
    ).state;
    st = approveProposal(st, { address: S1, isUserCall: true }, 1);
    st = approveProposal(st, { address: S2, isUserCall: true }, 1);
    st = skipHeights(st, 25n);
    st = executeAfterTimelock(st, { address: S1, isUserCall: true }, 1);

    expect(() =>
      guardianVeto(st, { address: GUARD, isUserCall: true }, 1, 'Too late')
    ).toThrow(/cannot veto terminal/);
  });

  it('35. ExpireProposal panics before expiryHeight and uncommits after expiryHeight', () => {
    let st = setupBootstrapped(5_000_000n);
    st = createProposal(
      st,
      { address: S1, isUserCall: true },
      {
        kind: 'SPEND',
        title: 'Stale Proposal',
        summary: 'Expires at 1100',
        recipientStr: CAND,
        amountUgnot: 2_500_000n,
        expiryHeight: 1100n,
      }
    ).state;

    expect(() => expireProposal(st, { address: CAND, isUserCall: true }, 1)).toThrow(
      /has not reached expiryHeight/
    );

    st = skipHeights(st, 100n);
    st = expireProposal(st, { address: CAND, isUserCall: true }, 1);
    expect(st.proposals[0].status).toBe('EXPIRED');
    expect(st.availableUgnot).toBe(5_000_000n);
    expect(st.committedUgnot).toBe(0n);
  });
});

describe('Audit Chain Integrity, Render(path) & CLI Generators', () => {
  it('36. seeded realm verifies intact SHA-256 audit chain', () => {
    const st = createSeededQuorumRealm();
    const check = verifyAuditChain(st);
    expect(check.valid).toBe(true);
    expect(check.checked).toBe(st.audits.length);
  });

  it('37. audit chain verification detects tampered audit payload', () => {
    const st = createSeededQuorumRealm();
    st.audits[2].note = 'tampered note';
    const check = verifyAuditChain(st);
    expect(check.valid).toBe(false);
    expect(check.brokenAtSeq).toBe(st.audits[2].seq);
  });

  it('38. Render("") renders summary metrics and proposal table', () => {
    const st = createSeededQuorumRealm();
    const md = renderMarkdown(st, '');
    expect(md).toContain('# QuorumForge');
    expect(md).toContain('2-of-3');
    expect(md).toContain('Q1 Security Audit Disbursement');
  });

  it('39. Render("proposal/1") renders approval matrix and timelock countdown', () => {
    const st = createSeededQuorumRealm();
    const md = renderMarkdown(st, 'proposal/1');
    expect(md).toContain('# Proposal #1');
    expect(md).toContain('Signer Approval Matrix');
    expect(md).toContain('10 blks remaining');
  });

  it('40. Render("signers"), Render("audit"), and Render("safety") serve expected sections', () => {
    const st = createSeededQuorumRealm();
    expect(renderMarkdown(st, 'signers')).toContain(GUARD);
    expect(renderMarkdown(st, 'audit')).toContain('PROPOSAL_VETOED');
    expect(renderMarkdown(st, 'safety')).toContain('IsUserCall()');
  });

  it('41. Render handles unknown routes and missing proposal IDs with 404', () => {
    const st = createSeededQuorumRealm();
    expect(renderMarkdown(st, 'proposal/999')).toContain('404');
    expect(renderMarkdown(st, 'bad/path')).toContain('404');
  });

  it('42. computeApprovalMaskAndCount handles multi-signer masks cleanly', () => {
    const { mask, count } = computeApprovalMaskAndCount([S1, S2, S3], [S2, S3]);
    expect(mask).toBe(6n);
    expect(count).toBe(2);
  });

  it('43. gnokeyCli builds valid PowerShell addpkg and call commands for onyx-1', () => {
    const cfg = {
      network: 'onyx-1' as const,
      namespace: DEFAULT_NAMESPACE,
      keyName: DEFAULT_KEY_NAME,
      gasFee: '100000ugnot',
      gasWanted: '8000000',
    };
    expect(buildPkgPath(cfg.namespace)).toBe(
      `gno.land/r/${DEFAULT_NAMESPACE}/quorumforge`
    );
    expect(buildGnowebUrl('onyx-1', cfg.namespace, 'safety')).toBe(
      `https://onyx.testnets.gno.land/r/${DEFAULT_NAMESPACE}/quorumforge:safety`
    );
    const addCmd = buildAddPkgCommand(cfg);
    expect(addCmd).toContain('gnokey maketx addpkg');
    expect(addCmd).toContain('tavern-builder');
    expect(addCmd).toContain('https://rpc.onyx.testnets.gno.land:443');

    const callCmd = buildCallCommand(cfg, 'FundTreasury', ['Seed'], 5_000_000n);
    expect(callCmd).toContain('-func "FundTreasury"');
    expect(callCmd).toContain('-send "5000000ugnot"');

    const queryCmd = buildQueryRenderCommand(cfg, 'audit');
    expect(queryCmd).toContain('vm/qrender');
  });

  it('44. exportAuditProofJson emits valid verifiable JSON snapshot', () => {
    const st = createSeededQuorumRealm();
    const raw = exportAuditProofJson(st, {
      network: 'onyx-1',
      namespace: DEFAULT_NAMESPACE,
      keyName: DEFAULT_KEY_NAME,
      gasFee: '100000ugnot',
      gasWanted: '8000000',
    });
    const parsed = JSON.parse(raw);
    expect(parsed.schema).toBe('quorum-forge.audit-proof.v1');
    expect(parsed.integrity.valid).toBe(true);
    expect(parsed.governance.threshold).toBe(2);
  });

  it('45. reserve conservation invariant holds across full seeded lifecycle', () => {
    const st = createSeededQuorumRealm();
    const stats = getTreasuryStats(st);
    expect(stats.availableUgnot + stats.committedUgnot).toBe(
      stats.totalFundedUgnot - stats.totalExecutedUgnot
    );
    expect(stats.realmTreasuryBalance).toBe(stats.availableUgnot + stats.committedUgnot);
  });
});
