import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  Plus,
  ShieldBan,
  Undo2,
  Users,
  XCircle,
} from 'lucide-react';
import {
  CreateProposalInput,
  DEMO_ACTORS,
  DemoActor,
  Proposal,
  ProposalKind,
  ProposalStatus,
  RealmState,
  computeApprovalMaskAndCount,
} from '../engine/quorumRealm';

interface GovernanceWorkbenchProps {
  state: RealmState;
  activeActor: DemoActor;
  selectedProposalId: number;
  onSelectProposal: (id: number) => void;
  onActorChange: (actorId: string) => void;
  onFundTreasury: (amountUgnot: bigint, note: string) => void;
  onCreateProposal: (input: CreateProposalInput) => void;
  onApprove: (proposalId: number) => void;
  onRevoke: (proposalId: number) => void;
  onExecute: (proposalId: number) => void;
  onGuardianVeto: (proposalId: number, reason: string) => void;
  onExpire: (proposalId: number) => void;
}

export function formatGnot(ugnot: bigint): string {
  const whole = ugnot / 1_000_000n;
  const frac = ugnot % 1_000_000n;
  if (frac === 0n) {
    return `${whole.toLocaleString()} GNOT`;
  }
  const fracStr = frac.toString().padStart(6, '0').replace(/0+$/, '');
  return `${whole.toLocaleString()}.${fracStr} GNOT`;
}

function statusBadgeClass(status: ProposalStatus): string {
  switch (status) {
    case 'EXECUTED':
      return 'badge badge-emerald';
    case 'QUEUED':
      return 'badge badge-navy';
    case 'PENDING':
      return 'badge badge-amber';
    case 'VETOED':
      return 'badge badge-danger';
    case 'EXPIRED':
      return 'badge';
  }
}

export const GovernanceWorkbench: React.FC<GovernanceWorkbenchProps> = ({
  state,
  activeActor,
  selectedProposalId,
  onSelectProposal,
  onActorChange,
  onFundTreasury,
  onCreateProposal,
  onApprove,
  onRevoke,
  onExecute,
  onGuardianVeto,
  onExpire,
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showFundForm, setShowFundForm] = useState(false);
  const [fundAmount, setFundAmount] = useState('2000000');
  const [fundNote, setFundNote] = useState('Ecosystem reserve top-up');

  const [kind, setKind] = useState<ProposalKind>('SPEND');
  const [title, setTitle] = useState('Protocol Documentation Bounty');
  const [summary, setSummary] = useState(
    'Disburse 1,200,000 ugnot upon timelock maturity for Gno.land developer guides'
  );
  const [recipient, setRecipient] = useState(DEMO_ACTORS[4].address);
  const [amountUgnot, setAmountUgnot] = useState('1200000');
  const [newThreshold, setNewThreshold] = useState(String(state.threshold || 2));
  const [newTimelock, setNewTimelock] = useState(state.timelockBlocks.toString() || '25');
  const [addSigner, setAddSigner] = useState(DEMO_ACTORS[4].address);
  const [removeSigner, setRemoveSigner] = useState(DEMO_ACTORS[2].address);
  const [expiryDelta, setExpiryDelta] = useState('600');
  const [vetoReason, setVetoReason] = useState('Failed constitutional compliance check');

  const selected: Proposal | undefined =
    state.proposals.find((p) => p.id === selectedProposalId) ?? state.proposals[0];

  const totalReserves = state.availableUgnot + state.committedUgnot;
  const availablePct =
    totalReserves > 0n ? Number((state.availableUgnot * 100n) / totalReserves) : 0;
  const committedPct = totalReserves > 0n ? 100 - availablePct : 0;

  const submitFund = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = BigInt(fundAmount.trim() || '0');
    onFundTreasury(parsed, fundNote);
    setShowFundForm(false);
  };

  const submitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    const delta = BigInt(expiryDelta.trim() || '600');
    onCreateProposal({
      kind,
      title,
      summary,
      recipientStr: recipient,
      amountUgnot: BigInt(amountUgnot.trim() || '0'),
      newThreshold: Number(newThreshold),
      newTimelockBlocks: BigInt(newTimelock.trim() || '25'),
      addSignerStr: addSigner,
      removeSignerStr: removeSigner,
      expiryHeight: state.blockHeight + delta,
    });
    setShowCreateForm(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Active Identity & Treasury Bar */}
      <div className="actor-bar">
        <div className="actor-controls">
          <Users size={16} strokeWidth={1.5} color="var(--text-secondary)" />
          <label htmlFor="actor-select" style={{ fontWeight: 500 }}>
            Active EOA / Caller
          </label>
          <select
            id="actor-select"
            className="select"
            value={activeActor.id}
            onChange={(e) => onActorChange(e.target.value)}
          >
            {DEMO_ACTORS.map((actor) => (
              <option key={actor.id} value={actor.id}>
                {actor.label} — {actor.role}
              </option>
            ))}
          </select>
          <span className="badge mono">{activeActor.address}</span>
          {!activeActor.isUserCall && (
            <span className="badge badge-danger">CodeRealm (Blocked by IsUserCall)</span>
          )}
        </div>
        <div className="actions-row">
          <button
            type="button"
            className="btn"
            onClick={() => setShowFundForm((v) => !v)}
          >
            <Coins size={16} strokeWidth={1.5} />
            {showFundForm ? 'Close Deposit' : 'Fund Treasury'}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowCreateForm((v) => !v)}
          >
            <Plus size={16} strokeWidth={1.5} />
            {showCreateForm ? 'Close Proposal' : 'New Proposal'}
          </button>
        </div>
      </div>

      {/* Treasury Reserve Split Bar */}
      <section className="panel" style={{ padding: '16px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 8,
          }}
        >
          <span style={{ fontWeight: 600, fontSize: 13 }}>
            Treasury Reserve Allocation ({state.threshold}-of-{state.signers.length} Quorum ·{' '}
            {state.timelockBlocks.toString()}-block Timelock)
          </span>
          <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            Available: {state.availableUgnot.toLocaleString()} ugnot ({availablePct}%) · Committed:{' '}
            {state.committedUgnot.toLocaleString()} ugnot ({committedPct}%)
          </span>
        </div>
        <div className="reserve-bar-track" aria-label="Treasury Reserve Allocation Bar">
          <div className="reserve-bar-available" style={{ width: `${availablePct}%` }} />
          <div className="reserve-bar-committed" style={{ width: `${committedPct}%` }} />
        </div>
      </section>

      {/* Fund Treasury Drawer */}
      {showFundForm && (
        <form className="panel" onSubmit={submitFund}>
          <div className="panel-header">
            <h2 className="panel-title">FundTreasury (EOA OriginSend)</h2>
            <span className="badge badge-emerald">Requires active EOA</span>
          </div>
          <div className="form-grid">
            <div>
              <label className="field-label" htmlFor="fund-amt">
                Deposit Amount (ugnot)
              </label>
              <input
                id="fund-amt"
                className="input mono"
                style={{ width: '100%' }}
                value={fundAmount}
                onChange={(e) => setFundAmount(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="fund-note">
                Audit Note
              </label>
              <input
                id="fund-note"
                className="input"
                style={{ width: '100%' }}
                value={fundNote}
                onChange={(e) => setFundNote(e.target.value)}
              />
            </div>
          </div>
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-emerald">
              <Coins size={16} strokeWidth={1.5} />
              Send {BigInt(fundAmount || '0').toLocaleString()} ugnot
            </button>
          </div>
        </form>
      )}

      {/* Create Proposal Drawer */}
      {showCreateForm && (
        <form className="panel" onSubmit={submitProposal}>
          <div className="panel-header">
            <h2 className="panel-title">CreateProposal</h2>
            <span className="badge badge-navy">Signer-only · Checks-Effects Reserve Lock</span>
          </div>
          <div className="form-grid">
            <div>
              <label className="field-label" htmlFor="prop-kind">
                Proposal Kind
              </label>
              <select
                id="prop-kind"
                className="select"
                style={{ width: '100%' }}
                value={kind}
                onChange={(e) => setKind(e.target.value as ProposalKind)}
              >
                <option value="SPEND">SPEND (Reserve &amp; Disburse ugnot)</option>
                <option value="PARAM_THRESHOLD">PARAM_THRESHOLD (Quorum &amp; Timelock)</option>
                <option value="ROTATE_SIGNER">ROTATE_SIGNER (Add / Swap Constitutional Seat)</option>
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="prop-expiry">
                Expiry Window (blocks from #{state.blockHeight.toString()})
              </label>
              <input
                id="prop-expiry"
                className="input mono"
                style={{ width: '100%' }}
                value={expiryDelta}
                onChange={(e) => setExpiryDelta(e.target.value)}
                required
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="field-label" htmlFor="prop-title">
                Proposal Title
              </label>
              <input
                id="prop-title"
                className="input"
                style={{ width: '100%' }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="field-label" htmlFor="prop-summary">
                Summary / Constitutional Rationale
              </label>
              <textarea
                id="prop-summary"
                className="textarea"
                rows={2}
                style={{ width: '100%' }}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                required
              />
            </div>

            {kind === 'SPEND' && (
              <>
                <div>
                  <label className="field-label" htmlFor="prop-recip">
                    Recipient g1 Address
                  </label>
                  <input
                    id="prop-recip"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prop-amt">
                    Amount (ugnot)
                  </label>
                  <input
                    id="prop-amt"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={amountUgnot}
                    onChange={(e) => setAmountUgnot(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {kind === 'PARAM_THRESHOLD' && (
              <>
                <div>
                  <label className="field-label" htmlFor="prop-thresh">
                    New Threshold (1..{state.signers.length})
                  </label>
                  <input
                    id="prop-thresh"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={newThreshold}
                    onChange={(e) => setNewThreshold(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prop-tl">
                    New Timelock (blocks)
                  </label>
                  <input
                    id="prop-tl"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={newTimelock}
                    onChange={(e) => setNewTimelock(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {kind === 'ROTATE_SIGNER' && (
              <>
                <div>
                  <label className="field-label" htmlFor="prop-add">
                    Add Signer (optional)
                  </label>
                  <input
                    id="prop-add"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={addSigner}
                    onChange={(e) => setAddSigner(e.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prop-rem">
                    Remove Signer (optional)
                  </label>
                  <input
                    id="prop-rem"
                    className="input mono"
                    style={{ width: '100%' }}
                    value={removeSigner}
                    onChange={(e) => setRemoveSigner(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary">
              Submit Proposal
            </button>
          </div>
        </form>
      )}

      {/* Main Two-Column Ledger */}
      <div className="two-col">
        {/* Left: Proposal List */}
        <aside className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Proposals ({state.proposals.length})</h2>
            <span className="badge mono">
              {state.threshold}-of-{state.signers.length}
            </span>
          </div>
          <div className="proposal-list">
            {[...state.proposals].reverse().map((p) => {
              const { count } = computeApprovalMaskAndCount(state.signers, p.approverAddrs);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`proposal-item ${selected?.id === p.id ? 'selected' : ''}`}
                  onClick={() => onSelectProposal(p.id)}
                >
                  <div className="proposal-item-top">
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      #{p.id} · {p.kind}
                    </span>
                    <span className={statusBadgeClass(p.status)}>{p.status}</span>
                  </div>
                  <p className="proposal-item-title">{p.title}</p>
                  <div className="proposal-item-meta mono">
                    <span>
                      Approvals: {count}/{state.threshold}
                    </span>
                    <span>
                      {p.kind === 'SPEND'
                        ? formatGnot(p.amountUgnot)
                        : p.kind === 'PARAM_THRESHOLD'
                          ? `Thresh ${p.newThreshold}`
                          : 'Rotate Seat'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Selected Proposal Detail, Signer Matrix & Timelock Countdown */}
        {selected ? (
          <section className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Proposal #{selected.id}
                  </span>
                  <span className="badge">{selected.kind}</span>
                  <span className={statusBadgeClass(selected.status)}>{selected.status}</span>
                </div>
                <h2 className="panel-title" style={{ fontSize: 18, marginTop: 4 }}>
                  {selected.title}
                </h2>
              </div>
              {selected.kind === 'SPEND' && (
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Committed Spend</div>
                  <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>
                    {formatGnot(selected.amountUgnot)}
                  </div>
                </div>
              )}
            </div>

            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{selected.summary}</p>

            {/* Metadata Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 12,
                padding: 12,
                borderRadius: 10,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-subtle)',
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Proposer</div>
                <div className="mono" style={{ fontSize: 12 }}>
                  {selected.proposer.slice(0, 12)}...{selected.proposer.slice(-6)}
                </div>
              </div>
              {selected.kind === 'SPEND' && (
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Recipient</div>
                  <div className="mono" style={{ fontSize: 12 }}>
                    {selected.recipient.slice(0, 12)}...{selected.recipient.slice(-6)}
                  </div>
                </div>
              )}
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Created / Expiry</div>
                <div className="mono" style={{ fontSize: 12 }}>
                  #{selected.createdAtHeight.toString()} -&gt; #{selected.expiryHeight.toString()}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Approval Bitmask</div>
                <div className="mono" style={{ fontSize: 12 }}>
                  0x{selected.approvalMask.toString(16)} ({selected.approvalCount}/{state.threshold})
                </div>
              </div>
            </div>

            {/* Block-Height Timelock Countdown Bar */}
            {(() => {
              const totalSpan = state.timelockBlocks > 0n ? state.timelockBlocks : 1n;
              const isQueued = selected.status === 'QUEUED';
              const isExecuted = selected.status === 'EXECUTED';
              let elapsed = 0n;
              let remaining = totalSpan;
              let pct = 0;
              if (isQueued) {
                elapsed =
                  state.blockHeight > selected.queuedHeight
                    ? state.blockHeight - selected.queuedHeight
                    : 0n;
                if (elapsed > totalSpan) elapsed = totalSpan;
                remaining =
                  selected.executableAtHeight > state.blockHeight
                    ? selected.executableAtHeight - state.blockHeight
                    : 0n;
                pct = Number((elapsed * 100n) / totalSpan);
              } else if (isExecuted) {
                elapsed = totalSpan;
                remaining = 0n;
                pct = 100;
              }
              const ready = isQueued && remaining === 0n;

              return (
                <div className="timelock-box">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                      <Clock size={16} strokeWidth={1.5} />
                      Timelock Countdown Window
                    </span>
                    <span className="mono" style={{ fontSize: 12 }}>
                      {isQueued
                        ? ready
                          ? `READY FOR EXECUTION (Height #${state.blockHeight.toString()} >= #${selected.executableAtHeight.toString()})`
                          : `${remaining.toString()} blocks remaining -> #${selected.executableAtHeight.toString()}`
                        : isExecuted
                          ? `Executed at block #${selected.resolvedHeight.toString()}`
                          : `Armed upon reaching ${state.threshold} approvals (${state.timelockBlocks.toString()} blks)`}
                    </span>
                  </div>
                  <div className="timelock-track">
                    <div
                      className={`timelock-fill ${ready || isExecuted ? 'ready' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 11,
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span>
                      Queued:{' '}
                      {selected.queuedHeight > 0n
                        ? `#${selected.queuedHeight.toString()}`
                        : 'Pending quorum'}
                    </span>
                    <span>
                      Current: #{state.blockHeight.toString()} ({pct}%)
                    </span>
                    <span>
                      Target:{' '}
                      {selected.executableAtHeight > 0n
                        ? `#${selected.executableAtHeight.toString()}`
                        : `+${state.timelockBlocks.toString()} blks`}
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* Signer Quorum Matrix */}
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 600 }}>
                Signer Quorum Approval Matrix ({state.threshold}-of-{state.signers.length})
              </h3>
              <div className="matrix-table-wrap">
                <table className="matrix-table">
                  <thead>
                    <tr>
                      <th>Slot</th>
                      <th>Constitutional Signer</th>
                      <th>Bitmask</th>
                      <th>Vote State</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.signers.map((signer, idx) => {
                      const approved = selected.approverAddrs.includes(signer);
                      const isCurrentActor = signer === activeActor.address;
                      return (
                        <tr key={signer}>
                          <td className="mono">#{idx}</td>
                          <td className="mono">
                            {signer}
                            {isCurrentActor && (
                              <span
                                className="badge badge-navy"
                                style={{ marginLeft: 8 }}
                              >
                                Active EOA
                              </span>
                            )}
                          </td>
                          <td className="mono">1&lt;&lt;{idx}</td>
                          <td>
                            {approved ? (
                              <span className="badge badge-emerald">APPROVED</span>
                            ) : (
                              <span className="badge">AWAITING</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {selected.vetoReason && (
              <div className="banner banner-err" style={{ marginBottom: 0 }}>
                <span>
                  Guardian Veto Reason: <strong className="mono">{selected.vetoReason}</strong>
                </span>
              </div>
            )}

            {/* Action Bar */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                paddingTop: 8,
                borderTop: '1px solid var(--border)',
              }}
            >
              <div className="actions-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onApprove(selected.id)}
                  disabled={selected.status !== 'PENDING' && selected.status !== 'QUEUED'}
                >
                  <CheckCircle2 size={16} strokeWidth={1.5} />
                  ApproveProposal
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onRevoke(selected.id)}
                  disabled={selected.status !== 'PENDING' && selected.status !== 'QUEUED'}
                >
                  <Undo2 size={16} strokeWidth={1.5} />
                  RevokeApproval
                </button>
                <button
                  type="button"
                  className="btn btn-emerald"
                  onClick={() => onExecute(selected.id)}
                  disabled={selected.status !== 'QUEUED'}
                >
                  <CheckCircle2 size={16} strokeWidth={1.5} />
                  ExecuteAfterTimelock
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onExpire(selected.id)}
                  disabled={selected.status !== 'PENDING' && selected.status !== 'QUEUED'}
                >
                  <XCircle size={16} strokeWidth={1.5} />
                  ExpireProposal
                </button>
              </div>

              {(selected.status === 'PENDING' || selected.status === 'QUEUED') && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    className="input"
                    style={{ flex: 1, minWidth: 220 }}
                    value={vetoReason}
                    onChange={(e) => setVetoReason(e.target.value)}
                    aria-label="Guardian Veto Reason"
                    placeholder="Guardian veto attestation reason..."
                  />
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onGuardianVeto(selected.id, vetoReason)}
                  >
                    <ShieldBan size={16} strokeWidth={1.5} />
                    GuardianVeto
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="panel">No proposal selected.</section>
        )}
      </div>
    </div>
  );
};
