import gnomodToml from '../../gno/r/cocvn157/quorumforge/gnomod.toml?raw';
import typesGno from '../../gno/r/cocvn157/quorumforge/types.gno?raw';
import quorumGno from '../../gno/r/cocvn157/quorumforge/quorum.gno?raw';
import renderGno from '../../gno/r/cocvn157/quorumforge/render.gno?raw';
import quorumTestGno from '../../gno/r/cocvn157/quorumforge/quorum_test.gno?raw';

export interface GnoSourceFile {
  filename: string;
  summary: string;
  content: string;
}

export const GNO_SOURCE_FILES: GnoSourceFile[] = [
  {
    filename: 'gnomod.toml',
    summary: 'Gno v0.9 module manifest for gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge',
    content: gnomodToml,
  },
  {
    filename: 'types.gno',
    summary: 'Multisig proposals, bitmap/status enums, defensive snapshots, overflow-safe int64 math',
    content: typesGno,
  },
  {
    filename: 'quorum.gno',
    summary: 'Crossing functions, EOA IsUserCall guards, timelock queue, Guardian Veto, SHA-256 ledger',
    content: quorumGno,
  },
  {
    filename: 'render.gno',
    summary: 'Multi-route gnoweb Render(path) markdown explorer (/, proposal/<id>, signers, audit, safety)',
    content: renderGno,
  },
  {
    filename: 'quorum_test.gno',
    summary: 'Gno v1.8.0 unit & adversarial tests (timelock boundary, Guardian Veto, rotation, MITM)',
    content: quorumTestGno,
  },
];
