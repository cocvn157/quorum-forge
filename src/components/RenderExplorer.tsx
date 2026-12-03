import React from 'react';
import { Globe } from 'lucide-react';
import { RealmState, renderMarkdown } from '../engine/quorumRealm';
import { MarkdownRenderer } from './MarkdownRenderer';

interface RenderExplorerProps {
  state: RealmState;
  route: string;
  onChangeRoute: (route: string) => void;
}

export const RenderExplorer: React.FC<RenderExplorerProps> = ({
  state,
  route,
  onChangeRoute,
}) => {
  const markdown = renderMarkdown(state, route);
  const quickRoutes = [
    { label: ':home', value: '' },
    ...state.proposals.slice(0, 3).map((p) => ({
      label: `:proposal/${p.id}`,
      value: `proposal/${p.id}`,
    })),
    { label: ':signers', value: 'signers' },
    { label: ':audit', value: 'audit' },
    { label: ':safety', value: 'safety' },
  ];

  return (
    <div className="gnoweb-browser">
      <div className="gnoweb-toolbar">
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 600,
            fontSize: 13,
          }}
        >
          <Globe size={16} strokeWidth={1.5} />
          gnoweb Render(path)
        </span>
        <input
          className="input mono"
          style={{ flex: 1, minWidth: 220 }}
          value={route}
          onChange={(e) => onChangeRoute(e.target.value)}
          aria-label="gnoweb Render path"
          placeholder="proposal/1, signers, audit, safety"
        />
        <div className="actions-row">
          {quickRoutes.map((r) => (
            <button
              key={r.label}
              type="button"
              className={`btn btn-sm mono ${route === r.value ? 'btn-primary' : ''}`}
              onClick={() => onChangeRoute(r.value)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <MarkdownRenderer markdown={markdown} onNavigateRoute={onChangeRoute} />
    </div>
  );
};
