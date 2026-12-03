import React, { useMemo, useState } from 'react';
import {
  Blocks,
  FastForward,
  Globe,
  Landmark,
  RotateCcw,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  CreateProposalInput,
  DEMO_ACTORS,
  RealmPanicError,
  RealmState,
  approveProposal,
  createProposal,
  createSeededQuorumRealm,
  executeAfterTimelock,
  expireProposal,
  fundTreasury,
  getTreasuryStats,
  guardianVeto,
  revokeApproval,
  skipHeights,
  verifyAuditChain,
} from './engine/quorumRealm';
import { GovernanceWorkbench, formatGnot } from './components/GovernanceWorkbench';
import { RenderExplorer } from './components/RenderExplorer';
import { SafetyLab } from './components/SafetyLab';
import { DeployAuditHub } from './components/DeployAuditHub';

type TabKey = 'workbench' | 'render' | 'safety' | 'deploy';

export const App: React.FC = () => {
  const [realmState, setRealmState] = useState<RealmState>(() => createSeededQuorumRealm());
  const [activeTab, setActiveTab] = useState<TabKey>('workbench');
  const [activeActorId, setActiveActorId] = useState<string>('signer1');
  const [selectedProposalId, setSelectedProposalId] = useState<number>(1);
  const [renderRoute, setRenderRoute] = useState<string>('');
  const [banner, setBanner] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const activeActor = useMemo(
    () => DEMO_ACTORS.find((a) => a.id === activeActorId) ?? DEMO_ACTORS[0],
    [activeActorId]
  );

  const stats = useMemo(() => getTreasuryStats(realmState), [realmState]);
  const auditCheck = useMemo(() => verifyAuditChain(realmState), [realmState]);
  const selectedProposal = useMemo(
    () =>
      realmState.proposals.find((p) => p.id === selectedProposalId) ??
      realmState.proposals[0],
    [realmState, selectedProposalId]
  );

  const runMutation = (fn: () => { next: RealmState; message: string; selectId?: number }) => {
    try {
      const result = fn();
      setRealmState(result.next);
      if (result.selectId !== undefined) {
        setSelectedProposalId(result.selectId);
      }
      setBanner({ kind: 'ok', text: result.message });
    } catch (err) {
      const msg =
        err instanceof RealmPanicError
          ? `GnoVM Abort · panic("${err.message}")`
          : err instanceof Error
            ? err.message
            : String(err);
      setBanner({ kind: 'err', text: msg });
    }
  };

  const handleFundTreasury = (amountUgnot: bigint, note: string) => {
    runMutation(() => {
      const res = fundTreasury(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall, originSendUgnot: amountUgnot },
        note
      );
      return {
        next: res.state,
        message: `Funded ${amountUgnot.toLocaleString()} ugnot into available reserve (${res.availableUgnot.toLocaleString()} ugnot total available).`,
      };
    });
  };

  const handleCreateProposal = (input: CreateProposalInput) => {
    runMutation(() => {
      const res = createProposal(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        input
      );
      return {
        next: res.state,
        selectId: res.proposalId,
        message: `Created ${input.kind} Proposal #${res.proposalId} at block #${res.state.blockHeight.toString()}.`,
      };
    });
  };

  const handleApprove = (proposalId: number) => {
    runMutation(() => {
      const next = approveProposal(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        proposalId
      );
      const p = next.proposals.find((item) => item.id === proposalId);
      return {
        next,
        message: `${activeActor.label} approved Proposal #${proposalId} (${p?.status ?? 'UPDATED'}).`,
      };
    });
  };

  const handleRevoke = (proposalId: number) => {
    runMutation(() => {
      const next = revokeApproval(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        proposalId
      );
      return {
        next,
        message: `${activeActor.label} revoked approval on Proposal #${proposalId}.`,
      };
    });
  };

  const handleExecute = (proposalId: number) => {
    runMutation(() => {
      const next = executeAfterTimelock(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        proposalId
      );
      return {
        next,
        message: `Executed Proposal #${proposalId} after timelock maturity at block #${next.blockHeight.toString()}.`,
      };
    });
  };

  const handleGuardianVeto = (proposalId: number, reason: string) => {
    runMutation(() => {
      const next = guardianVeto(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        proposalId,
        reason
      );
      return {
        next,
        message: `Guardian vetoed Proposal #${proposalId} and uncommitted reserved funds.`,
      };
    });
  };

  const handleExpire = (proposalId: number) => {
    runMutation(() => {
      const next = expireProposal(
        realmState,
        { address: activeActor.address, isUserCall: activeActor.isUserCall },
        proposalId
      );
      return {
        next,
        message: `Expired Proposal #${proposalId} and restored committed reserves.`,
      };
    });
  };

  const handleSkipBlocks = (delta: bigint) => {
    runMutation(() => {
      const next = skipHeights(realmState, delta);
      return {
        next,
        message: `Advanced simulated chain height by +${delta.toString()} -> #${next.blockHeight.toString()}.`,
      };
    });
  };

  const handleReset = () => {
    setRealmState(createSeededQuorumRealm());
    setSelectedProposalId(1);
    setRenderRoute('');
    setBanner({ kind: 'ok', text: 'Reset QuorumForge realm to seeded onyx-1 ledger state.' });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-group">
            <div className="brand-mark" aria-hidden="true">
              <Landmark size={16} strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="brand-title">QuorumForge</h1>
              <p className="brand-subtitle">
                Constitutional M-of-N multisig, timelock queue &amp; Guardian Veto ledger
              </p>
            </div>
          </div>

          <div className="topbar-meta">
            <div className="meta-chip mono">
              <span className="status-dot" />
              <span>{stats.chainId}</span>
              <span>·</span>
              <Blocks size={14} strokeWidth={1.5} />
              <span>#{stats.blockHeight.toString()}</span>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => handleSkipBlocks(10n)}
              title="Advance simulated chain height by 10 blocks"
            >
              <FastForward size={14} strokeWidth={1.5} />
              +10 blks
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => handleSkipBlocks(25n)}
              title="Advance simulated chain height by 25 blocks"
            >
              <FastForward size={14} strokeWidth={1.5} />
              +25 blks
            </button>
            <button type="button" className="btn btn-sm" onClick={handleReset}>
              <RotateCcw size={14} strokeWidth={1.5} />
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="main-container">
        {/* KPI Strip */}
        <section className="stats-grid" aria-label="Treasury & Quorum Accounting">
          <div className="stat-card">
            <div className="stat-label">Available reserve</div>
            <div className="stat-value mono">{formatGnot(stats.availableUgnot)}</div>
            <div className="stat-sub mono">
              Committed: {formatGnot(stats.committedUgnot)}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Quorum rule</div>
            <div className="stat-value mono">
              {stats.threshold}-of-{stats.signerCount}
            </div>
            <div className="stat-sub mono">
              Timelock: {stats.timelockBlocks.toString()} blocks
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Executed disbursements</div>
            <div className="stat-value mono">{formatGnot(stats.totalExecutedUgnot)}</div>
            <div className="stat-sub mono">
              Total funded: {formatGnot(stats.totalFundedUgnot)}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Audit chain integrity</div>
            <div className="stat-value mono" style={{ fontSize: 18, paddingTop: 4 }}>
              {auditCheck.valid ? 'Verified SHA-256' : 'Tampered'}
            </div>
            <div className="stat-sub mono">
              #{stats.auditCount} · {stats.latestAuditDigest.slice(0, 12)}...
            </div>
          </div>
        </section>

        {/* Banner */}
        {banner && (
          <div
            role="status"
            className={`banner ${banner.kind === 'ok' ? 'banner-ok' : 'banner-err'}`}
          >
            <span className="mono">{banner.text}</span>
            <button type="button" className="btn btn-sm" onClick={() => setBanner(null)}>
              Dismiss
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <nav className="nav-tabs" aria-label="Primary Views">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'workbench' ? 'active' : ''}`}
            onClick={() => setActiveTab('workbench')}
          >
            <Landmark size={16} strokeWidth={1.5} />
            Governance Ledger
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'render' ? 'active' : ''}`}
            onClick={() => setActiveTab('render')}
          >
            <Globe size={16} strokeWidth={1.5} />
            Render(path) Explorer
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'safety' ? 'active' : ''}`}
            onClick={() => setActiveTab('safety')}
          >
            <ShieldAlert size={16} strokeWidth={1.5} />
            Adversarial Safety Lab
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'deploy' ? 'active' : ''}`}
            onClick={() => setActiveTab('deploy')}
          >
            <Terminal size={16} strokeWidth={1.5} />
            gnokey CLI &amp; Gno Source
          </button>
        </nav>

        <main>
          {activeTab === 'workbench' && (
            <GovernanceWorkbench
              state={realmState}
              activeActor={activeActor}
              selectedProposalId={selectedProposalId}
              onSelectProposal={setSelectedProposalId}
              onActorChange={setActiveActorId}
              onFundTreasury={handleFundTreasury}
              onCreateProposal={handleCreateProposal}
              onApprove={handleApprove}
              onRevoke={handleRevoke}
              onExecute={handleExecute}
              onGuardianVeto={handleGuardianVeto}
              onExpire={handleExpire}
            />
          )}
          {activeTab === 'render' && (
            <RenderExplorer
              state={realmState}
              route={renderRoute}
              onChangeRoute={setRenderRoute}
            />
          )}
          {activeTab === 'safety' && <SafetyLab state={realmState} />}
          {activeTab === 'deploy' && (
            <DeployAuditHub state={realmState} selectedProposal={selectedProposal} />
          )}
        </main>
      </div>
    </div>
  );
};
