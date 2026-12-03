# DoraHacks Submission — QuorumForge (Gnome Tavern Hackathon | Gno.land)

> **Naming Compliance:** `QuorumForge` (`quorum-forge`) does not start with `"Gno"` and complies with all Gnome Tavern Hackathon naming rules.

- **Project Name:** QuorumForge
- **Tagline:** Constitutional M-of-N multisig governance, block-height timelock queue, Guardian Veto, and reserve commitment ledger for Gno.land (`onyx-1`).
- **GitHub Repository:** `https://github.com/cocvn157/quorum-forge`
- **Live Interactive Workbench:** `https://cocvn157.github.io/quorum-forge/`
- **Demo Video (MP4):** `https://cdn.jsdelivr.net/gh/cocvn157/quorum-forge@media/quorum-forge-demo.mp4`
- **Gno.land Realm Path (`onyx-1`):** `gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge`
- **Builder Key:** `g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4` (`tavern-builder` / `@cocvn157`)
- **Country of Residence:** Vietnam
- **Contact:** `cocvn157@gmail.com`
- **KYC Confirmation:** `Yes`
- **License:** MIT (`2026 Luu Quoc Trung (@cocvn157)`)

---

## Problem & Solution

On-chain DAO treasuries and protocol councils on Gno.land need deterministic M-of-N multisig execution with an enforceable timelock review window, emergency Guardian Veto, and strict invariants preventing concurrent spend proposals from oversubscribing balances or signer rotations from bricking quorum.

**QuorumForge** solves this with:
1. **Reserve-Committed `SPEND` Proposals (`availableUgnot` vs `committedUgnot`)**
   - Creating a `SPEND` proposal immediately locks `amountUgnot` out of `availableUgnot` into `committedUgnot`, eliminating concurrent double-spend races.
   - `GuardianVeto` and `ExpireProposal` atomically restore committed reserves back to `availableUgnot`.
2. **Block-Height Timelock Queue & Revocation Brake**
   - Reaching `threshold` moves a proposal from `PENDING` to `QUEUED` and sets `ExecutableAtHeight = QueuedHeight + timelockBlocks`.
   - `RevokeApproval` demotes a `QUEUED` proposal back to `PENDING` (resetting the timelock) if active approvals fall below `threshold`.
3. **Non-Bricking Constitutional Quorum Invariant (`1 <= threshold <= len(signers)`)**
   - Enforced at `InitGovernance`, `PARAM_THRESHOLD`, and both creation and execution of `ROTATE_SIGNER`.
   - Active approvals are recomputed against the current signer list at execution time so rotated-out signers' historical votes cannot push proposals through.
4. **Interrealm v2 Security & Chained SHA-256 Ledger**
   - Every crossing entrypoint checks `cur.Previous().IsUserCall()` before `unsafe.OriginSend()`.
   - Checks-Effects-Interactions ordering commits state and SHA-256 chained audit entries before `banker.NewBanker(banker.BankerTypeRealmSend, cur).SendCoins(...)`.
   - Full `gnoweb` support via `Render(path)` (`""`, `proposal/<id>`, `signers`, `audit`, `safety`).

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

# 3. Seed treasury reserves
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

# 4. Create first SPEND proposal
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge" `
  -func "CreateProposal" `
  -args "SPEND" `
  -args "Q1 Security Audit Disbursement" `
  -args "Release 1,000,000 ugnot after 25-block timelock" `
  -args "g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec" `
  -args "1000000" `
  -args "0" `
  -args "0" `
  -args "" `
  -args "" `
  -args "99999999" `
  -gas-fee 25000ugnot `
  -gas-wanted 4000000 `
  -chainid "onyx-1" `
  -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```
