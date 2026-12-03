import React, { useState } from 'react';
import { Play, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  DEMO_ACTORS,
  RealmPanicError,
  RealmState,
  approveProposal,
  createEmptyRealm,
  createProposal,
  executeAfterTimelock,
  fundTreasury,
  guardianVeto,
  initGovernance,
  skipHeights,
} from '../engine/quorumRealm';

interface SafetyLabProps {
  state: RealmState;
}

interface VectorResult {
  executed: boolean;
  aborted: boolean;
  message: string;
}

interface AttackVector {
  id: string;
  title: string;
  invariant: string;
  description: string;
  run: (baseState: RealmState) => string;
}

const VECTORS: AttackVector[] = [
  {
    id: 'coderealm_mitm',
    title: '1. CodeRealm MITM OriginSend Spoofing',
    invariant: 'cur.Previous().IsUserCall()',
    description:
      'An attacker deploys a malicious realm gno.land/r/evil/mitm that wraps FundTreasury or CreateProposal to spoof OriginSend or signer identity.',
    run: (base) => {
      const evil = DEMO_ACTORS[5];
      fundTreasury(base, { ...evil, originSendUgnot: 1_000_000n }, 'MITM attempt');
      return 'UNEXPECTED PASS';
    },
  },
  {
    id: 'early_timelock',
    title: '2. Early Execution 1 Block Before Timelock',
    invariant: 'runtime.ChainHeight() >= ExecutableAtHeight',
    description:
      'A queued proposal with 25-block timelock is executed at +24 blocks before ExecutableAtHeight matures.',
    run: () => {
      const s1 = DEMO_ACTORS[0].address;
      const s2 = DEMO_ACTORS[1].address;
      const guard = DEMO_ACTORS[3].address;
      const cand = DEMO_ACTORS[4].address;
      let st = createEmptyRealm('onyx-1', 1000n);
      st = initGovernance(st, { address: s1, isUserCall: true }, `${s1},${s2}`, 2, 25n, guard);
      st = fundTreasury(st, { address: s1, isUserCall: true, originSendUgnot: 2_000_000n }, 'seed').state;
      st = createProposal(st, { address: s1, isUserCall: true }, {
        kind: 'SPEND',
        title: 'Early Exec Check',
        summary: 'Attempt early payout',
        recipientStr: cand,
        amountUgnot: 500_000n,
        expiryHeight: 1500n,
      }).state;
      st = approveProposal(st, { address: s1, isUserCall: true }, 1);
      st = approveProposal(st, { address: s2, isUserCall: true }, 1);
      st = skipHeights(st, 24n);
      executeAfterTimelock(st, { address: s1, isUserCall: true }, 1);
      return 'UNEXPECTED PASS';
    },
  },
  {
    id: 'double_approval',
    title: '3. Signer Double-Approval Replay',
    invariant: '!hasSignerApproved(p, caller)',
    description:
      'A single signer attempts to cast 2 approvals on the same proposal to satisfy a 2-of-3 quorum unilaterally.',
    run: (base) => {
      const s2 = DEMO_ACTORS[1];
      approveProposal(base, s2, 2);
      return 'UNEXPECTED PASS';
    },
  },
  {
    id: 'brick_rotation',
    title: '4. Signer Removal Bricking Threshold (3 > 2)',
    invariant: '1 <= threshold <= len(nextSigners)',
    description:
      'In a 3-of-3 configuration, a proposer attempts ROTATE_SIGNER removing a signer without replacement, which would permanently brick governance.',
    run: () => {
      const s1 = DEMO_ACTORS[0].address;
      const s2 = DEMO_ACTORS[1].address;
      const s3 = DEMO_ACTORS[2].address;
      const guard = DEMO_ACTORS[3].address;
      let st = createEmptyRealm('onyx-1', 1000n);
      st = initGovernance(
        st,
        { address: s1, isUserCall: true },
        `${s1},${s2},${s3}`,
        3,
        10n,
        guard
      );
      createProposal(st, { address: s1, isUserCall: true }, {
        kind: 'ROTATE_SIGNER',
        title: 'Brick Council',
        summary: 'Drop signer below threshold',
        removeSignerStr: s3,
        expiryHeight: 1500n,
      });
      return 'UNEXPECTED PASS';
    },
  },
  {
    id: 'reserve_oversubscribe',
    title: '5. Concurrent SPEND Reserve Oversubscription',
    invariant: 'amountUgnot <= availableUgnot',
    description:
      'A signer submits a new SPEND proposal requesting more ugnot than remains in availableUgnot after earlier proposals committed reserves.',
    run: (base) => {
      const s1 = DEMO_ACTORS[0];
      const cand = DEMO_ACTORS[4].address;
      createProposal(base, s1, {
        kind: 'SPEND',
        title: 'Oversubscribe Treasury',
        summary: 'Request exceeds availableUgnot',
        recipientStr: cand,
        amountUgnot: base.availableUgnot + 1n,
        expiryHeight: base.blockHeight + 500n,
      });
      return 'UNEXPECTED PASS';
    },
  },
  {
    id: 'unauthorized_veto',
    title: '6. Non-Guardian Signer Attempting GuardianVeto',
    invariant: 'caller == guardian',
    description:
      'An ordinary multisig signer attempts to hijack GuardianVeto to cancel a queued proposal.',
    run: (base) => {
      const s1 = DEMO_ACTORS[0];
      guardianVeto(base, s1, 1, 'Signer impersonating guardian');
      return 'UNEXPECTED PASS';
    },
  },
];

export const SafetyLab: React.FC<SafetyLabProps> = ({ state }) => {
  const [results, setResults] = useState<Record<string, VectorResult>>({});

  const runVector = (vector: AttackVector) => {
    try {
      const unexpected = vector.run(state);
      setResults((prev) => ({
        ...prev,
        [vector.id]: { executed: true, aborted: false, message: unexpected },
      }));
    } catch (err) {
      const msg =
        err instanceof RealmPanicError
          ? `panic("${err.message}")`
          : err instanceof Error
            ? err.message
            : String(err);
      setResults((prev) => ({
        ...prev,
        [vector.id]: { executed: true, aborted: true, message: msg },
      }));
    }
  };

  const runAll = () => {
    for (const v of VECTORS) {
      runVector(v);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="panel-title">
            <ShieldAlert size={16} strokeWidth={1.5} />
            Adversarial Safety Lab (6 Threat Vectors)
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
            Execute live adversarial state transitions against the QuorumForge TS/Gno engine to verify deterministic GnoVM panic aborts.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={runAll}>
          <Play size={16} strokeWidth={1.5} />
          Run All 6 Vectors
        </button>
      </div>

      <div className="attack-grid">
        {VECTORS.map((v) => {
          const res = results[v.id];
          return (
            <article key={v.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{v.title}</h3>
                <span className="badge mono">{v.invariant}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
                {v.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 'auto' }}>
                <button type="button" className="btn btn-sm" onClick={() => runVector(v)}>
                  <Play size={14} strokeWidth={1.5} />
                  Simulate Attack
                </button>
                {res && (
                  <span className={`badge mono ${res.aborted ? 'badge-emerald' : 'badge-danger'}`}>
                    <ShieldCheck size={14} strokeWidth={1.5} />
                    {res.aborted ? `BLOCKED: ${res.message}` : res.message}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
