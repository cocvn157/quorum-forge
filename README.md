# QuorumForge

Constitutional **M-of-N Multisig Governance, Block-Height Timelock Queue & Guardian Veto Realm** for Gno.land (`v0.9` / `v1.8.0` / `onyx-1`), paired with a Swiss-ledger interactive governance workbench.

- **GitHub Repository:** `https://github.com/cocvn157/quorum-forge`
- **Live Interactive Workbench:** `https://cocvn157.github.io/quorum-forge/`
- **Demo Video (MP4):** `https://cdn.jsdelivr.net/gh/cocvn157/quorum-forge@media/quorum-forge-demo.mp4`
- **Gno.land Realm Path (`onyx-1`):** `gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge`
- **License:** MIT (`2026 Luu Quoc Trung (@cocvn157)`)

---

## Core Architecture

### 1. Idiomatic Gno v0.9 Realm (`gno/r/cocvn157/quorumforge/`)

- `InitGovernance` — Initializes `signers []address` (`1..16`, distinct valid Bech32 `g1` addresses), `threshold` (`1 <= threshold <= len(signers)`), `timelockBlocks`, and an optional distinct `guardian` veto address.
- `FundTreasury` — Deposits `ugnot` into `availableUgnot` with strict `cur.Previous().IsUserCall()` + `unsafe.OriginSend()` validation.
- `CreateProposal` — Supports `SPEND`, `PARAM_THRESHOLD`, and `ROTATE_SIGNER` proposals:
  - `SPEND` immediately moves `amountUgnot` from `availableUgnot` to `committedUgnot`, preventing concurrent proposals from oversubscribing treasury reserves.
  - `ROTATE_SIGNER` enforces `1 <= threshold <= len(nextSigners)` at both creation and execution so governance can never be bricked by dropping signers below quorum.
- `ApproveProposal` & `RevokeApproval` — Tracks signer approvals and `uint64` bitmask (`1<<idx`), transitions `PENDING -> QUEUED` when active approvals reach `threshold`, and demotes `QUEUED -> PENDING` (clearing the timelock) if revocations drop active approvals below `threshold`.
- `ExecuteAfterTimelock` — Enforces `runtime.ChainHeight() >= ExecutableAtHeight` and `< ExpiryHeight`, re-verifies active signer quorum at execution time, commits state mutations (Checks-Effects-Interactions), and dispatches `banker.NewBanker(banker.BankerTypeRealmSend, cur).SendCoins(...)`.
- `GuardianVeto` & `ExpireProposal` — Atomically restore committed `SPEND` reserves back to `availableUgnot` and record chained SHA-256 audit entries.
- `Render(path)` — Multi-route `gnoweb` markdown views for `""`, `proposal/<id>`, `signers`, `audit`, and `safety`.

### 2. Companion Governance Workbench (`src/`)

- Bit-for-bit TypeScript mirror (`src/engine/quorumRealm.ts`) verified by `51` Vitest tests and `tsc --noEmit`.
- Signer Quorum Approval Matrix (`1<<idx` bitmask), Block-Height Timelock Countdown Bar, Treasury Reserve Split Bar, `Render(path)` Explorer, 6-vector Adversarial Safety Lab, and copy-ready PowerShell `gnokey` generator.

---

## Linux Gno CI & Local Verification

Gno unit tests run on Ubuntu Linux in `.github/workflows/gno-ci.yml` against `gnolang/gno` `v1.8.0`:

```bash
gno test -root-dir /tmp/gno -v ./gno/r/cocvn157/quorumforge
```

Frontend & TS mirror verification:

```powershell
npm.cmd install
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
```

---

## Exact `onyx-1` Deployment Commands (`tavern-builder`)

```powershell
# 1. Deploy package to onyx-1
gnokey maketx addpkg `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge" `
  -pkgdir ".\gno\r\cocvn157\quorumforge" `
  -max-deposit "50000000ugnot" `
  -gas-fee 100000ugnot `
  -gas-wanted 8000000 `
  -chainid "onyx-1" `
  -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder

# 2. Initialize 2-of-3 multisig with 25-block timelock & Guardian Veto
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge" `
  -func "InitGovernance" `
  -args "g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4,g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5,g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj" `
  -args "2" `
  -args "25" `
  -args "g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg" `
  -gas-fee 25000ugnot `
  -gas-wanted 4000000 `
  -chainid "onyx-1" `
  -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder

# 3. Fund treasury reserves
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge" `
  -func "FundTreasury" `
  -args "Genesis Governance Reserve" `
  -send "2000000ugnot" `
  -gas-fee 25000ugnot `
  -gas-wanted 4000000 `
  -chainid "onyx-1" `
  -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder

# 4. Query gnoweb Render output
gnokey query vm/qrender `
  -data "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:" `
  -remote "https://rpc.onyx.testnets.gno.land:443"
```
