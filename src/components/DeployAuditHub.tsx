import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, Terminal } from 'lucide-react';
import { GNO_SOURCE_FILES } from '../engine/gnoSources';
import {
  CliConfig,
  DEFAULT_KEY_NAME,
  DEFAULT_NAMESPACE,
  GNO_NETWORKS,
  GnoNetworkKey,
  buildAddPkgCommand,
  buildCallCommand,
  buildGnowebUrl,
  buildQueryRenderCommand,
  exportAuditProofJson,
} from '../engine/gnokeyCli';
import { DEMO_ACTORS, Proposal, RealmState } from '../engine/quorumRealm';

interface DeployAuditHubProps {
  state: RealmState;
  selectedProposal?: Proposal;
}

export const DeployAuditHub: React.FC<DeployAuditHubProps> = ({
  state,
  selectedProposal,
}) => {
  const [cfg, setCfg] = useState<CliConfig>({
    network: 'onyx-1',
    namespace: DEFAULT_NAMESPACE,
    keyName: DEFAULT_KEY_NAME,
    gasFee: '100000ugnot',
    gasWanted: '8000000',
  });
  const [selectedFile, setSelectedFile] = useState<string>(GNO_SOURCE_FILES[2].filename);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile =
    GNO_SOURCE_FILES.find((f) => f.filename === selectedFile) ?? GNO_SOURCE_FILES[0];

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(id);
    }
  };

  const downloadProof = () => {
    const json = exportAuditProofJson(state, cfg);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quorumforge-audit-proof-${state.chainId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const addPkgCmd = buildAddPkgCommand(cfg);
  const initCmd = buildCallCommand(cfg, 'InitGovernance', [
    `${DEMO_ACTORS[0].address},${DEMO_ACTORS[1].address},${DEMO_ACTORS[2].address}`,
    '2',
    '25',
    DEMO_ACTORS[3].address,
  ]);
  const fundCmd = buildCallCommand(cfg, 'FundTreasury', ['Genesis Governance Reserve'], 2_000_000n);
  const createCmd = buildCallCommand(cfg, 'CreateProposal', [
    'SPEND',
    selectedProposal?.title ?? 'Q1 Security Audit Disbursement',
    selectedProposal?.summary ?? 'Release 1,000,000 ugnot after 25-block timelock',
    selectedProposal?.recipient || DEMO_ACTORS[4].address,
    (selectedProposal?.amountUgnot || 1_000_000n).toString(),
    '0',
    '0',
    '',
    '',
    (state.blockHeight + 5000n).toString(),
  ]);
  const queryCmd = buildQueryRenderCommand(cfg, 'audit');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Network & Key Configuration */}
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <Terminal size={16} strokeWidth={1.5} />
            PowerShell gnokey CLI Generator (onyx-1)
          </h2>
          <div className="actions-row">
            <span className="badge mono">{buildGnowebUrl(cfg.network, cfg.namespace)}</span>
            <button type="button" className="btn btn-sm" onClick={downloadProof}>
              <Download size={14} strokeWidth={1.5} />
              Export Audit Proof JSON
            </button>
          </div>
        </div>

        <div className="form-grid">
          <div>
            <label className="field-label" htmlFor="cli-network">
              Target Network
            </label>
            <select
              id="cli-network"
              className="select"
              style={{ width: '100%' }}
              value={cfg.network}
              onChange={(e) =>
                setCfg((c) => ({ ...c, network: e.target.value as GnoNetworkKey }))
              }
            >
              {Object.values(GNO_NETWORKS).map((n) => (
                <option key={n.key} value={n.key}>
                  {n.label} ({n.chainId})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="cli-key">
              Local gnokey Key Name
            </label>
            <input
              id="cli-key"
              className="input mono"
              style={{ width: '100%' }}
              value={cfg.keyName}
              onChange={(e) => setCfg((c) => ({ ...c, keyName: e.target.value }))}
            />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label className="field-label" htmlFor="cli-ns">
              Realm Namespace (g1... address)
            </label>
            <input
              id="cli-ns"
              className="input mono"
              style={{ width: '100%' }}
              value={cfg.namespace}
              onChange={(e) => setCfg((c) => ({ ...c, namespace: e.target.value }))}
            />
          </div>
        </div>
      </section>

      {/* Command Cards */}
      <div className="attack-grid">
        {[
          { id: 'addpkg', title: '1. Deploy Realm (maketx addpkg)', cmd: addPkgCmd },
          { id: 'init', title: '2. Initialize 2-of-3 Multisig (InitGovernance)', cmd: initCmd },
          { id: 'fund', title: '3. Seed Treasury (FundTreasury)', cmd: fundCmd },
          { id: 'propose', title: '4. Create Proposal + Query Audit (CreateProposal)', cmd: `${createCmd}\n\n${queryCmd}` },
        ].map((item) => (
          <section key={item.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{item.title}</h3>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => copyText(item.id, item.cmd)}
              >
                {copiedId === item.id ? (
                  <>
                    <Check size={14} strokeWidth={1.5} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={1.5} />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="code-block">{item.cmd}</pre>
          </section>
        ))}
      </div>

      {/* Gno v0.9 Source Inspector */}
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <FileCode2 size={16} strokeWidth={1.5} />
            Gno v0.9 Realm Source ({activeFile.filename})
          </h2>
          <div className="actions-row">
            {GNO_SOURCE_FILES.map((f) => (
              <button
                key={f.filename}
                type="button"
                className={`btn btn-sm mono ${selectedFile === f.filename ? 'btn-primary' : ''}`}
                onClick={() => setSelectedFile(f.filename)}
              >
                {f.filename}
              </button>
            ))}
          </div>
        </div>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-secondary)' }}>
          {activeFile.summary}
        </p>
        <pre className="code-block" style={{ maxHeight: 420 }}>
          {activeFile.content}
        </pre>
      </section>
    </div>
  );
};
