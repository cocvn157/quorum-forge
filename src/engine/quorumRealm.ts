import { isValidGnoAddress } from './bech32';
import { sha256Hex } from './sha256';

export const DENOM_UGNOT = 'ugnot';
export const MAX_SIGNERS = 16;
export const MAX_TITLE_LEN = 96;
export const MAX_SUMMARY_LEN = 512;
export const MAX_NOTE_LEN = 280;
export const MIN_TIMELOCK_BLOCKS = 1n;
export const MAX_TIMELOCK_BLOCKS = 1_000_000n;
export const MAX_INT64 = (1n << 63n) - 1n;
export const GENESIS_AUDIT_DIGEST =
  '0000000000000000000000000000000000000000000000000000000000000000';

export type ProposalKind = 'SPEND' | 'PARAM_THRESHOLD' | 'ROTATE_SIGNER';
export type ProposalStatus = 'PENDING' | 'QUEUED' | 'EXECUTED' | 'VETOED' | 'EXPIRED';

export interface CallerContext {
  address: string;
  isUserCall: boolean;
  originSendUgnot?: bigint;
}

export interface DemoActor {
  id: string;
  label: string;
  role: string;
  address: string;
  isUserCall: boolean;
}

export const DEMO_ACTORS: DemoActor[] = [
  {
    id: 'signer1',
    label: 'Signer #1 (Builder)',
    role: 'Constitutional Signer',
    address: 'g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4',
    isUserCall: true,
  },
  {
    id: 'signer2',
    label: 'Signer #2 (Core)',
    role: 'Constitutional Signer',
    address: 'g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5',
    isUserCall: true,
  },
  {
    id: 'signer3',
    label: 'Signer #3 (Treasury)',
    role: 'Constitutional Signer',
    address: 'g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj',
    isUserCall: true,
  },
  {
    id: 'guardian',
    label: 'Guardian (Veto)',
    role: 'Constitutional Guardian',
    address: 'g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg',
    isUserCall: true,
  },
  {
    id: 'candidate',
    label: 'Signer #4 (Candidate)',
    role: 'Rotation Candidate / Recipient',
    address: 'g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec',
    isUserCall: true,
  },
  {
    id: 'evil_realm',
    label: 'CodeRealm MITM',
    role: 'Adversarial CodeRealm',
    address: 'gno.land/r/evil/mitm',
    isUserCall: false,
  },
];

export interface Proposal {
  id: number;
  kind: ProposalKind;
  title: string;
  summary: string;
  proposer: string;
  recipient: string;
  amountUgnot: bigint;
  newThreshold: number;
  newTimelockBlocks: bigint;
  addSigner: string;
  removeSigner: string;
  status: ProposalStatus;
  approvalMask: bigint;
  approvalCount: number;
  createdAtHeight: bigint;
  queuedHeight: bigint;
  executableAtHeight: bigint;
  expiryHeight: bigint;
  resolvedHeight: bigint;
  vetoReason: string;
  approverAddrs: string[];
}

export interface AuditEntry {
  seq: number;
  height: bigint;
  action: string;
  proposalId: number;
  actor: string;
  amountUgnot: bigint;
  note: string;
  prevDigest: string;
  digest: string;
}

export interface RealmState {
  chainId: string;
  blockHeight: bigint;
  initialized: boolean;
  signers: string[];
  threshold: number;
  timelockBlocks: bigint;
  guardian: string;
  proposals: Proposal[];
  audits: AuditEntry[];
  nextProposalSeq: number;
  nextAuditSeq: number;
  latestAuditDigest: string;
  availableUgnot: bigint;
  committedUgnot: bigint;
  totalFundedUgnot: bigint;
  totalExecutedUgnot: bigint;
  realmTreasuryBalance: bigint;
  recipientBalances: Record<string, bigint>;
}

export interface TreasuryStats {
  chainId: string;
  blockHeight: bigint;
  initialized: boolean;
  signerCount: number;
  threshold: number;
  timelockBlocks: bigint;
  proposalCount: number;
  auditCount: number;
  availableUgnot: bigint;
  committedUgnot: bigint;
  totalFundedUgnot: bigint;
  totalExecutedUgnot: bigint;
  realmTreasuryBalance: bigint;
  latestAuditDigest: string;
}

export interface CreateProposalInput {
  kind: ProposalKind;
  title: string;
  summary: string;
  recipientStr?: string;
  amountUgnot?: bigint;
  newThreshold?: number;
  newTimelockBlocks?: bigint;
  addSignerStr?: string;
  removeSignerStr?: string;
  expiryHeight: bigint;
}

export class RealmPanicError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RealmPanicError';
  }
}

function requireCond(cond: boolean, msg: string): void {
  if (!cond) {
    throw new RealmPanicError(msg);
  }
}

export function safeAddInt64(a: bigint, b: bigint): bigint {
  if (a < 0n || b < 0n) {
    throw new RealmPanicError('negative ugnot amount not permitted');
  }
  if (a > MAX_INT64 - b) {
    throw new RealmPanicError('int64 overflow in ugnot accounting');
  }
  return a + b;
}

export function safeSubInt64(a: bigint, b: bigint): bigint {
  if (b < 0n || a < b) {
    throw new RealmPanicError('int64 underflow in ugnot accounting');
  }
  return a - b;
}

function cloneState(state: RealmState): RealmState {
  return {
    ...state,
    signers: [...state.signers],
    proposals: state.proposals.map((p) => ({
      ...p,
      approverAddrs: [...p.approverAddrs],
    })),
    audits: state.audits.map((a) => ({ ...a })),
    recipientBalances: { ...state.recipientBalances },
  };
}

function appendAudit(
  state: RealmState,
  action: string,
  proposalId: number,
  actor: string,
  amountUgnot: bigint,
  note: string
): void {
  const seq = state.nextAuditSeq + 1;
  state.nextAuditSeq = seq;
  const height = state.blockHeight;
  const prev = state.latestAuditDigest;

  const payload = `${prev}|${seq}|${height.toString()}|${action}|${proposalId}|${actor}|${amountUgnot.toString()}|${note}`;
  const digest = sha256Hex(payload);

  state.audits.push({
    seq,
    height,
    action,
    proposalId,
    actor,
    amountUgnot,
    note,
    prevDigest: prev,
    digest,
  });
  state.latestAuditDigest = digest;
}

export function computeApprovalMaskAndCount(
  signers: string[],
  approverAddrs: string[]
): { mask: bigint; count: number } {
  let mask = 0n;
  let count = 0;
  for (let idx = 0; idx < signers.length; idx++) {
    if (approverAddrs.includes(signers[idx])) {
      mask |= 1n << BigInt(idx);
      count++;
    }
  }
  return { mask, count };
}

function recomputeApprovals(signers: string[], proposal: Proposal): void {
  const { mask, count } = computeApprovalMaskAndCount(signers, proposal.approverAddrs);
  proposal.approvalMask = mask;
  proposal.approvalCount = count;
}

function validateSignerRotationInvariant(
  signers: string[],
  addSigner: string,
  removeSigner: string,
  curThreshold: number
): void {
  let nextCount = signers.length;
  if (addSigner !== '') nextCount++;
  if (removeSigner !== '') nextCount--;
  requireCond(nextCount >= 1 && nextCount <= MAX_SIGNERS, 'resulting signer count must be 1..16');
  requireCond(
    curThreshold >= 1 && curThreshold <= nextCount,
    'signer rotation would brick quorum: threshold exceeds remaining signers'
  );
}

export function createEmptyRealm(chainId = 'onyx-1', initialHeight = 1_480_000n): RealmState {
  return {
    chainId,
    blockHeight: initialHeight,
    initialized: false,
    signers: [],
    threshold: 0,
    timelockBlocks: 0n,
    guardian: '',
    proposals: [],
    audits: [],
    nextProposalSeq: 0,
    nextAuditSeq: 0,
    latestAuditDigest: GENESIS_AUDIT_DIGEST,
    availableUgnot: 0n,
    committedUgnot: 0n,
    totalFundedUgnot: 0n,
    totalExecutedUgnot: 0n,
    realmTreasuryBalance: 0n,
    recipientBalances: {},
  };
}

export function initGovernance(
  state: RealmState,
  caller: CallerContext,
  signersCSV: string,
  initThreshold: number,
  initTimelockBlocks: bigint,
  guardianStr: string
): RealmState {
  requireCond(
    caller.isUserCall,
    'InitGovernance must be called directly by an EOA (maketx call)'
  );
  requireCond(!state.initialized, 'governance already initialized');
  requireCond(isValidGnoAddress(caller.address), 'invalid caller address');

  const rawSigners = signersCSV.split(',');
  requireCond(
    rawSigners.length >= 1 && rawSigners.length <= MAX_SIGNERS,
    'signers count must be 1..16'
  );

  const parsed: string[] = [];
  const seen = new Set<string>();
  for (const raw of rawSigners) {
    const clean = raw.trim();
    requireCond(isValidGnoAddress(clean), 'invalid signer address');
    requireCond(!seen.has(clean), 'duplicate signer address');
    seen.add(clean);
    parsed.push(clean);
  }

  requireCond(
    Number.isInteger(initThreshold) && initThreshold >= 1 && initThreshold <= parsed.length,
    'threshold must satisfy 1 <= threshold <= len(signers)'
  );
  requireCond(
    initTimelockBlocks >= MIN_TIMELOCK_BLOCKS && initTimelockBlocks <= MAX_TIMELOCK_BLOCKS,
    'timelockBlocks out of bounds'
  );

  const cleanGuardian = guardianStr.trim();
  if (cleanGuardian !== '') {
    requireCond(isValidGnoAddress(cleanGuardian), 'invalid guardian address');
    requireCond(!seen.has(cleanGuardian), 'guardian must be distinct from signers');
  }

  const next = cloneState(state);
  next.initialized = true;
  next.signers = parsed;
  next.threshold = initThreshold;
  next.timelockBlocks = initTimelockBlocks;
  next.guardian = cleanGuardian;

  appendAudit(
    next,
    'GOV_INITIALIZED',
    0,
    caller.address,
    0n,
    `${initThreshold}-of-${parsed.length} timelock=${initTimelockBlocks.toString()}`
  );
  return next;
}

export function fundTreasury(
  state: RealmState,
  caller: CallerContext,
  note: string
): { state: RealmState; availableUgnot: bigint } {
  requireCond(
    caller.isUserCall,
    'FundTreasury must be called directly by an EOA (maketx call)'
  );
  requireCond(state.initialized, 'governance not initialized');
  requireCond(isValidGnoAddress(caller.address), 'invalid caller address');

  let cleanNote = note.trim();
  requireCond(cleanNote.length <= MAX_NOTE_LEN, 'note must be <= 280 chars');
  if (cleanNote === '') {
    cleanNote = 'treasury deposit';
  }

  const amount = caller.originSendUgnot ?? 0n;
  requireCond(amount > 0n, 'FundTreasury requires positive ugnot attachment');

  const next = cloneState(state);
  next.availableUgnot = safeAddInt64(next.availableUgnot, amount);
  next.totalFundedUgnot = safeAddInt64(next.totalFundedUgnot, amount);
  next.realmTreasuryBalance = safeAddInt64(next.realmTreasuryBalance, amount);

  appendAudit(next, 'TREASURY_FUNDED', 0, caller.address, amount, cleanNote);
  return { state: next, availableUgnot: next.availableUgnot };
}

export function createProposal(
  state: RealmState,
  caller: CallerContext,
  input: CreateProposalInput
): { state: RealmState; proposalId: number } {
  requireCond(
    caller.isUserCall,
    'CreateProposal must be called directly by an EOA (maketx call)'
  );
  requireCond(state.initialized, 'governance not initialized');
  requireCond(state.signers.includes(caller.address), 'only active signer can create proposal');

  const cleanTitle = input.title.trim();
  const cleanSummary = input.summary.trim();
  requireCond(
    cleanTitle.length >= 3 && cleanTitle.length <= MAX_TITLE_LEN,
    'title must be 3..96 chars'
  );
  requireCond(
    cleanSummary.length >= 5 && cleanSummary.length <= MAX_SUMMARY_LEN,
    'summary must be 5..512 chars'
  );

  const curHeight = state.blockHeight;
  requireCond(
    input.expiryHeight > curHeight + state.timelockBlocks,
    'expiryHeight must exceed current height + timelockBlocks'
  );

  let recipient = '';
  let amountUgnot = 0n;
  let newThreshold = 0;
  let newTimelockBlocks = 0n;
  let addSigner = '';
  let removeSigner = '';

  switch (input.kind) {
    case 'SPEND': {
      recipient = (input.recipientStr ?? '').trim();
      amountUgnot = input.amountUgnot ?? 0n;
      requireCond(isValidGnoAddress(recipient), 'SPEND requires valid recipient address');
      requireCond(amountUgnot > 0n, 'SPEND amountUgnot must be positive');
      requireCond(
        amountUgnot <= state.availableUgnot,
        'insufficient available treasury for spend commitment'
      );
      break;
    }
    case 'PARAM_THRESHOLD': {
      newThreshold = input.newThreshold ?? 0;
      newTimelockBlocks = input.newTimelockBlocks ?? 0n;
      requireCond(
        Number.isInteger(newThreshold) && newThreshold >= 1 && newThreshold <= state.signers.length,
        'PARAM_THRESHOLD requires 1 <= newThreshold <= len(signers)'
      );
      requireCond(
        newTimelockBlocks >= MIN_TIMELOCK_BLOCKS && newTimelockBlocks <= MAX_TIMELOCK_BLOCKS,
        'PARAM_THRESHOLD timelock out of bounds'
      );
      break;
    }
    case 'ROTATE_SIGNER': {
      const cleanAdd = (input.addSignerStr ?? '').trim();
      const cleanRem = (input.removeSignerStr ?? '').trim();
      requireCond(
        cleanAdd !== '' || cleanRem !== '',
        'ROTATE_SIGNER requires addSigner and/or removeSigner'
      );
      if (cleanAdd !== '') {
        requireCond(isValidGnoAddress(cleanAdd), 'invalid addSigner address');
        requireCond(!state.signers.includes(cleanAdd), 'addSigner is already an active signer');
        if (state.guardian !== '') {
          requireCond(cleanAdd !== state.guardian, 'guardian cannot be added as signer');
        }
        addSigner = cleanAdd;
      }
      if (cleanRem !== '') {
        requireCond(isValidGnoAddress(cleanRem), 'invalid removeSigner address');
        requireCond(state.signers.includes(cleanRem), 'removeSigner is not an active signer');
        removeSigner = cleanRem;
      }
      if (addSigner !== '' && removeSigner !== '') {
        requireCond(addSigner !== removeSigner, 'addSigner and removeSigner must differ');
      }
      validateSignerRotationInvariant(state.signers, addSigner, removeSigner, state.threshold);
      break;
    }
    default:
      throw new RealmPanicError(
        'unsupported proposal kind: must be SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER'
      );
  }

  const next = cloneState(state);
  if (input.kind === 'SPEND') {
    next.availableUgnot = safeSubInt64(next.availableUgnot, amountUgnot);
    next.committedUgnot = safeAddInt64(next.committedUgnot, amountUgnot);
  }

  const proposalId = next.nextProposalSeq + 1;
  next.nextProposalSeq = proposalId;

  const proposal: Proposal = {
    id: proposalId,
    kind: input.kind,
    title: cleanTitle,
    summary: cleanSummary,
    proposer: caller.address,
    recipient,
    amountUgnot,
    newThreshold,
    newTimelockBlocks,
    addSigner,
    removeSigner,
    status: 'PENDING',
    approvalMask: 0n,
    approvalCount: 0,
    createdAtHeight: curHeight,
    queuedHeight: 0n,
    executableAtHeight: 0n,
    expiryHeight: input.expiryHeight,
    resolvedHeight: 0n,
    vetoReason: '',
    approverAddrs: [],
  };
  next.proposals.push(proposal);

  appendAudit(
    next,
    'PROPOSAL_CREATED',
    proposalId,
    caller.address,
    amountUgnot,
    `${input.kind}: ${cleanTitle}`
  );
  return { state: next, proposalId };
}

function findProposal(state: RealmState, proposalId: number): Proposal {
  const p = state.proposals.find((item) => item.id === proposalId);
  requireCond(p !== undefined, 'proposal not found');
  return p!;
}

export function approveProposal(
  state: RealmState,
  caller: CallerContext,
  proposalId: number
): RealmState {
  requireCond(caller.isUserCall, 'ApproveProposal must be called directly by an EOA');
  requireCond(state.initialized, 'governance not initialized');
  requireCond(state.signers.includes(caller.address), 'only active signer can approve proposal');

  const next = cloneState(state);
  const p = findProposal(next, proposalId);
  requireCond(
    p.status === 'PENDING' || p.status === 'QUEUED',
    'proposal is not open for approval'
  );
  requireCond(next.blockHeight < p.expiryHeight, 'proposal has expired');
  requireCond(!p.approverAddrs.includes(caller.address), 'signer already approved this proposal');

  p.approverAddrs.push(caller.address);
  recomputeApprovals(next.signers, p);

  if (p.status === 'PENDING' && p.approvalCount >= next.threshold) {
    p.status = 'QUEUED';
    p.queuedHeight = next.blockHeight;
    p.executableAtHeight = safeAddInt64(next.blockHeight, next.timelockBlocks);
  }

  appendAudit(
    next,
    'PROPOSAL_APPROVED',
    proposalId,
    caller.address,
    0n,
    `approvals=${p.approvalCount}/${next.threshold} status=${p.status}`
  );
  return next;
}

export function revokeApproval(
  state: RealmState,
  caller: CallerContext,
  proposalId: number
): RealmState {
  requireCond(caller.isUserCall, 'RevokeApproval must be called directly by an EOA');
  requireCond(state.initialized, 'governance not initialized');
  requireCond(state.signers.includes(caller.address), 'only active signer can revoke approval');

  const next = cloneState(state);
  const p = findProposal(next, proposalId);
  requireCond(
    p.status === 'PENDING' || p.status === 'QUEUED',
    'cannot revoke approval on terminal proposal'
  );
  requireCond(p.approverAddrs.includes(caller.address), 'signer has not approved this proposal');

  p.approverAddrs = p.approverAddrs.filter((a) => a !== caller.address);
  recomputeApprovals(next.signers, p);

  if (p.status === 'QUEUED' && p.approvalCount < next.threshold) {
    p.status = 'PENDING';
    p.queuedHeight = 0n;
    p.executableAtHeight = 0n;
  }

  appendAudit(
    next,
    'APPROVAL_REVOKED',
    proposalId,
    caller.address,
    0n,
    `approvals=${p.approvalCount}/${next.threshold} status=${p.status}`
  );
  return next;
}

export function executeAfterTimelock(
  state: RealmState,
  caller: CallerContext,
  proposalId: number
): RealmState {
  requireCond(caller.isUserCall, 'ExecuteAfterTimelock must be called directly by an EOA');
  requireCond(state.initialized, 'governance not initialized');
  requireCond(isValidGnoAddress(caller.address), 'invalid caller address');

  const next = cloneState(state);
  const p = findProposal(next, proposalId);
  requireCond(p.status === 'QUEUED', 'proposal must be QUEUED to execute');
  requireCond(next.blockHeight >= p.executableAtHeight, 'timelock height not yet reached');
  requireCond(next.blockHeight < p.expiryHeight, 'proposal expired before execution');

  recomputeApprovals(next.signers, p);
  requireCond(p.approvalCount >= next.threshold, 'active signer approvals below threshold');

  p.status = 'EXECUTED';
  p.resolvedHeight = next.blockHeight;

  switch (p.kind) {
    case 'SPEND': {
      const amt = p.amountUgnot;
      requireCond(amt > 0n && amt <= next.committedUgnot, 'insufficient committed treasury balance');
      requireCond(next.realmTreasuryBalance >= amt, 'realm treasury deficit');

      next.committedUgnot = safeSubInt64(next.committedUgnot, amt);
      next.totalExecutedUgnot = safeAddInt64(next.totalExecutedUgnot, amt);
      next.realmTreasuryBalance = safeSubInt64(next.realmTreasuryBalance, amt);
      next.recipientBalances[p.recipient] = safeAddInt64(
        next.recipientBalances[p.recipient] ?? 0n,
        amt
      );
      appendAudit(next, 'PROPOSAL_EXECUTED', proposalId, caller.address, amt, `SPEND -> ${p.recipient}`);
      break;
    }
    case 'PARAM_THRESHOLD': {
      requireCond(
        p.newThreshold >= 1 && p.newThreshold <= next.signers.length,
        'newThreshold violates 1 <= threshold <= len(signers)'
      );
      requireCond(
        p.newTimelockBlocks >= MIN_TIMELOCK_BLOCKS && p.newTimelockBlocks <= MAX_TIMELOCK_BLOCKS,
        'newTimelockBlocks out of bounds'
      );
      next.threshold = p.newThreshold;
      next.timelockBlocks = p.newTimelockBlocks;
      appendAudit(
        next,
        'PROPOSAL_EXECUTED',
        proposalId,
        caller.address,
        0n,
        `PARAM_THRESHOLD=${next.threshold} timelock=${next.timelockBlocks.toString()}`
      );
      break;
    }
    case 'ROTATE_SIGNER': {
      if (p.addSigner !== '') {
        requireCond(!next.signers.includes(p.addSigner), 'addSigner already active at execution');
        if (next.guardian !== '') {
          requireCond(p.addSigner !== next.guardian, 'guardian cannot become signer');
        }
      }
      if (p.removeSigner !== '') {
        requireCond(next.signers.includes(p.removeSigner), 'removeSigner no longer active at execution');
      }
      validateSignerRotationInvariant(next.signers, p.addSigner, p.removeSigner, next.threshold);

      const rotated = next.signers.filter((s) => p.removeSigner === '' || s !== p.removeSigner);
      if (p.addSigner !== '') {
        rotated.push(p.addSigner);
      }
      next.signers = rotated;
      appendAudit(
        next,
        'PROPOSAL_EXECUTED',
        proposalId,
        caller.address,
        0n,
        `ROTATE_SIGNER signers=${next.signers.length} threshold=${next.threshold}`
      );
      break;
    }
  }

  return next;
}

export function guardianVeto(
  state: RealmState,
  caller: CallerContext,
  proposalId: number,
  reason: string
): RealmState {
  requireCond(caller.isUserCall, 'GuardianVeto must be called directly by an EOA');
  requireCond(state.initialized, 'governance not initialized');
  requireCond(state.guardian !== '', 'no guardian configured');
  requireCond(caller.address === state.guardian, 'only designated guardian can veto proposal');

  const next = cloneState(state);
  const p = findProposal(next, proposalId);
  requireCond(p.status === 'PENDING' || p.status === 'QUEUED', 'cannot veto terminal proposal');

  const cleanReason = reason.trim();
  requireCond(
    cleanReason.length >= 4 && cleanReason.length <= MAX_NOTE_LEN,
    'veto reason must be 4..280 chars'
  );

  p.status = 'VETOED';
  p.vetoReason = cleanReason;
  p.resolvedHeight = next.blockHeight;

  if (p.kind === 'SPEND') {
    next.committedUgnot = safeSubInt64(next.committedUgnot, p.amountUgnot);
    next.availableUgnot = safeAddInt64(next.availableUgnot, p.amountUgnot);
  }

  appendAudit(next, 'PROPOSAL_VETOED', proposalId, caller.address, p.amountUgnot, cleanReason);
  return next;
}

export function expireProposal(
  state: RealmState,
  caller: CallerContext,
  proposalId: number
): RealmState {
  requireCond(caller.isUserCall, 'ExpireProposal must be called directly by an EOA');
  requireCond(state.initialized, 'governance not initialized');

  const next = cloneState(state);
  const p = findProposal(next, proposalId);
  requireCond(p.status === 'PENDING' || p.status === 'QUEUED', 'proposal is already terminal');
  requireCond(next.blockHeight >= p.expiryHeight, 'proposal has not reached expiryHeight');

  p.status = 'EXPIRED';
  p.resolvedHeight = next.blockHeight;

  if (p.kind === 'SPEND') {
    next.committedUgnot = safeSubInt64(next.committedUgnot, p.amountUgnot);
    next.availableUgnot = safeAddInt64(next.availableUgnot, p.amountUgnot);
  }

  appendAudit(
    next,
    'PROPOSAL_EXPIRED',
    proposalId,
    caller.address,
    p.amountUgnot,
    'expired and uncommitted funds'
  );
  return next;
}

export function skipHeights(state: RealmState, delta: bigint): RealmState {
  requireCond(delta > 0n, 'delta blocks must be positive');
  const next = cloneState(state);
  next.blockHeight = safeAddInt64(next.blockHeight, delta);
  return next;
}

export function getTreasuryStats(state: RealmState): TreasuryStats {
  return {
    chainId: state.chainId,
    blockHeight: state.blockHeight,
    initialized: state.initialized,
    signerCount: state.signers.length,
    threshold: state.threshold,
    timelockBlocks: state.timelockBlocks,
    proposalCount: state.proposals.length,
    auditCount: state.audits.length,
    availableUgnot: state.availableUgnot,
    committedUgnot: state.committedUgnot,
    totalFundedUgnot: state.totalFundedUgnot,
    totalExecutedUgnot: state.totalExecutedUgnot,
    realmTreasuryBalance: state.realmTreasuryBalance,
    latestAuditDigest: state.latestAuditDigest,
  };
}

export function verifyAuditChain(state: RealmState): {
  valid: boolean;
  checked: number;
  brokenAtSeq?: number;
} {
  let prev = GENESIS_AUDIT_DIGEST;
  for (let i = 0; i < state.audits.length; i++) {
    const e = state.audits[i];
    if (e.prevDigest !== prev) {
      return { valid: false, checked: i, brokenAtSeq: e.seq };
    }
    const payload = `${e.prevDigest}|${e.seq}|${e.height.toString()}|${e.action}|${e.proposalId}|${e.actor}|${e.amountUgnot.toString()}|${e.note}`;
    const expected = sha256Hex(payload);
    if (expected !== e.digest) {
      return { valid: false, checked: i, brokenAtSeq: e.seq };
    }
    prev = e.digest;
  }
  return { valid: prev === state.latestAuditDigest, checked: state.audits.length };
}

function shortDigest(d: string): string {
  if (d.length <= 16) return d;
  return `${d.slice(0, 10)}...${d.slice(-6)}`;
}

function shortAddr(a: string): string {
  if (a.length <= 14) return a;
  return `${a.slice(0, 8)}...${a.slice(-4)}`;
}

function renderAuditTable(state: RealmState, limit: number): string {
  if (state.audits.length === 0) return '_No audit entries recorded._\n';
  const rows = [...state.audits].reverse().slice(0, limit);
  const lines = [
    '| Seq | Block | Action | Proposal | Actor | Amount | Digest |',
    '|---|---|---|---|---|---|---|',
  ];
  for (const e of rows) {
    lines.push(
      `| #${e.seq} | ${e.height.toString()} | \`${e.action}\` | #${e.proposalId} | \`${shortAddr(e.actor)}\` | ${e.amountUgnot.toString()} | \`${shortDigest(e.digest)}\` |`
    );
  }
  return `${lines.join('\n')}\n`;
}

export function renderMarkdown(state: RealmState, path: string): string {
  const clean = path.trim().replace(/^\/+|\/+$/g, '');
  if (clean === '') {
    const quorumStr = state.initialized
      ? `\`${state.threshold}-of-${state.signers.length}\` (Timelock \`${state.timelockBlocks.toString()} blks\`)`
      : '_Uninitialized_';

    const lines: string[] = [
      '# QuorumForge — Constitutional M-of-N Multisig & Timelock Realm',
      '',
      'Deterministic M-of-N governance, block-height timelock queue, Guardian Veto, reserve commitment accounting, and chained SHA-256 audit log on Gno.land.',
      '',
      '| Metric | Value |',
      '|---|---|',
      `| Chain / Height | \`${state.chainId}\` @ \`#${state.blockHeight.toString()}\` |`,
      `| Quorum Config | ${quorumStr} |`,
      `| Available Reserve | \`${state.availableUgnot.toString()} ugnot\` |`,
      `| Committed Reserve | \`${state.committedUgnot.toString()} ugnot\` |`,
      `| Total Funded / Executed | \`${state.totalFundedUgnot.toString()} / ${state.totalExecutedUgnot.toString()} ugnot\` |`,
      `| Audit Chain Head | \`${shortDigest(state.latestAuditDigest)}\` |`,
      '',
      '## Navigation',
      '',
      '- [Constitutional Signers (:signers)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:signers)',
      '- [Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:audit)',
      '- [Security Invariants (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:safety)',
      '',
      '## Governance Proposals',
      '',
    ];

    if (state.proposals.length === 0) {
      lines.push(
        '_No proposals submitted yet. Active signers can call `CreateProposal` once treasury is funded._'
      );
      return lines.join('\n');
    }

    lines.push('| ID | Kind | Title | Status | Approvals | Exec Height | Detail |');
    lines.push('|---|---|---|---|---|---|---|');
    for (const p of [...state.proposals].reverse()) {
      const { count } = computeApprovalMaskAndCount(state.signers, p.approverAddrs);
      const execCol = p.executableAtHeight > 0n ? `#${p.executableAtHeight.toString()}` : '-';
      lines.push(
        `| #${p.id} | \`${p.kind}\` | ${p.title} | \`${p.status}\` | ${count}/${state.threshold} | ${execCol} | [Inspect](:proposal/${p.id}) |`
      );
    }
    lines.push('');
    lines.push('## Recent Audit Trail');
    lines.push('');
    lines.push(renderAuditTable(state, 5));
    return lines.join('\n');
  }

  const parts = clean.split('/');
  if (parts.length === 2 && parts[0] === 'proposal') {
    const id = Number(parts[1]);
    if (!Number.isInteger(id) || id <= 0) {
      return '# 404 — Invalid Proposal ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:proposal/<id>`.';
    }
    const p = state.proposals.find((item) => item.id === id);
    if (!p) {
      return `# 404 — Proposal #${id} Not Found\n\n[Back to QuorumForge](:)`;
    }
    const { mask, count } = computeApprovalMaskAndCount(state.signers, p.approverAddrs);
    const lines: string[] = [
      `# Proposal #${p.id} — ${p.title}`,
      '',
      p.summary,
      '',
      '| Field | Value |',
      '|---|---|',
      `| Kind | \`${p.kind}\` |`,
      `| Status | \`${p.status}\` |`,
      `| Proposer | \`${p.proposer}\` |`,
      `| Active Approvals | \`${count} / ${state.threshold}\` (mask \`0x${mask.toString(16)}\`) |`,
      `| Created / Expiry Block | \`#${p.createdAtHeight.toString()} -> #${p.expiryHeight.toString()}\` |`,
    ];
    if (p.queuedHeight > 0n) {
      const rem = p.executableAtHeight > state.blockHeight ? p.executableAtHeight - state.blockHeight : 0n;
      lines.push(
        `| Queued / Executable Block | \`#${p.queuedHeight.toString()} -> #${p.executableAtHeight.toString()}\` (\`${rem.toString()} blks remaining\`) |`
      );
    }
    if (p.kind === 'SPEND') {
      lines.push(`| Recipient | \`${p.recipient}\` |`);
      lines.push(`| Committed Amount | \`${p.amountUgnot.toString()} ugnot\` |`);
    } else if (p.kind === 'PARAM_THRESHOLD') {
      lines.push(`| Proposed Threshold | \`${p.newThreshold}\` |`);
      lines.push(`| Proposed Timelock | \`${p.newTimelockBlocks.toString()} blocks\` |`);
    } else {
      lines.push(`| Add Signer | ${p.addSigner ? `\`${p.addSigner}\`` : '_none_'} |`);
      lines.push(`| Remove Signer | ${p.removeSigner ? `\`${p.removeSigner}\`` : '_none_'} |`);
    }
    if (p.vetoReason !== '') {
      lines.push(`| Guardian Veto Reason | ${p.vetoReason} |`);
    }
    lines.push('', '## Signer Approval Matrix', '', '| Slot | Signer Address | Bit | Vote |', '|---|---|---|---|');
    state.signers.forEach((s, idx) => {
      const voted = p.approverAddrs.includes(s) ? 'APPROVED' : 'PENDING';
      lines.push(`| #${idx} | \`${s}\` | \`1<<${idx}\` | \`${voted}\` |`);
    });
    lines.push('', '[Back to Ledger](:) · [Signers](:signers) · [Audit](:audit)');
    return lines.join('\n');
  }

  if (parts.length === 1 && parts[0] === 'signers') {
    if (!state.initialized) {
      return '# QuorumForge — Constitutional Signers & Guardian\n\n_Governance has not been initialized yet._\n\n[Back to Ledger](:)';
    }
    const guardStr = state.guardian ? `\`${state.guardian}\`` : '_Disabled_';
    const lines = [
      '# QuorumForge — Constitutional Signers & Guardian',
      '',
      `- **Quorum Rule:** \`${state.threshold}-of-${state.signers.length}\` (\`1 <= threshold <= len(signers)\`)`,
      `- **Timelock Window:** \`${state.timelockBlocks.toString()}\` blocks`,
      `- **Guardian Veto:** ${guardStr}`,
      '',
      '| Slot | Address | Bitmask |',
      '|---|---|---|',
    ];
    state.signers.forEach((s, idx) => {
      lines.push(`| #${idx} | \`${s}\` | \`0x${(1n << BigInt(idx)).toString(16)}\` |`);
    });
    lines.push('', '[Back to Ledger](:) · [Security Invariants](:safety)');
    return lines.join('\n');
  }

  if (parts.length === 1 && parts[0] === 'audit') {
    return [
      '# QuorumForge — Tamper-Evident Governance Audit Ledger',
      '',
      `Chain head digest: \`${state.latestAuditDigest}\``,
      '',
      renderAuditTable(state, 50),
      '[Back to Ledger](:)',
    ].join('\n');
  }

  if (parts.length === 1 && parts[0] === 'safety') {
    return [
      '# QuorumForge — Constitutional Security Invariants',
      '',
      '1. **EOA Payment Boundary (`IsUserCall()` + `OriginSend()`):** All state-mutating crossing functions reject intermediate `CodeRealm` callers and `MsgRun` scripts before inspecting `unsafe.OriginSend()`.',
      '2. **Reserve Commitment & No Double-Spend:** `SPEND` proposals move `amountUgnot` from `availableUgnot` into `committedUgnot` at creation, preventing concurrent proposals from oversubscribing treasury funds.',
      '3. **Block-Height Timelock Queue:** Reaching `threshold` moves a proposal to `QUEUED` and locks execution until `runtime.ChainHeight() >= QueuedHeight + timelockBlocks`.',
      '4. **Non-Bricking Quorum Invariant (`1 <= threshold <= len(signers)`):** Enforced at `InitGovernance`, `PARAM_THRESHOLD`, and both creation and execution of `ROTATE_SIGNER` proposals.',
      '5. **Guardian Veto & Expiry Uncommitment:** Vetoed or expired `SPEND` proposals atomically release `committedUgnot` back to `availableUgnot`.',
      '6. **Checks-Effects-Interactions & Value Snapshots:** Proposal status, reserves, and SHA-256 audit entries commit before `banker.SendCoins`; getters return defensive value copies.',
      '',
      '[Back to Ledger](:)',
    ].join('\n');
  }

  return '# 404 — Route Not Found\n\nAvailable routes: `/`, `proposal/<id>`, `signers`, `audit`, `safety`.';
}

export function createSeededQuorumRealm(): RealmState {
  const s1 = DEMO_ACTORS[0].address;
  const s2 = DEMO_ACTORS[1].address;
  const s3 = DEMO_ACTORS[2].address;
  const guard = DEMO_ACTORS[3].address;
  const cand = DEMO_ACTORS[4].address;

  let st = createEmptyRealm('onyx-1', 1_480_000n);
  st = initGovernance(
    st,
    { address: s1, isUserCall: true },
    `${s1},${s2},${s3}`,
    2,
    25n,
    guard
  );
  st = fundTreasury(
    st,
    { address: s1, isUserCall: true, originSendUgnot: 8_500_000n },
    'Genesis DAO Treasury Endowment'
  ).state;

  // Proposal #1: QUEUED SPEND (2/2 approvals, 10 blocks left in timelock)
  const p1 = createProposal(
    st,
    { address: s1, isUserCall: true },
    {
      kind: 'SPEND',
      title: 'Q1 Security Audit Disbursement',
      summary: 'Release 2,500,000 ugnot to security reviewer upon timelock maturity',
      recipientStr: cand,
      amountUgnot: 2_500_000n,
      expiryHeight: 1_481_000n,
    }
  );
  st = p1.state;
  st = approveProposal(st, { address: s1, isUserCall: true }, p1.proposalId);
  st = approveProposal(st, { address: s2, isUserCall: true }, p1.proposalId);
  st = skipHeights(st, 15n);

  // Proposal #2: PENDING SPEND (1/2 approvals, awaiting 2nd signer)
  const p2 = createProposal(
    st,
    { address: s2, isUserCall: true },
    {
      kind: 'SPEND',
      title: 'Onyx RPC Indexer Grant',
      summary: 'Allocate 1,500,000 ugnot for deterministic gnoweb telemetry mirror',
      recipientStr: cand,
      amountUgnot: 1_500_000n,
      expiryHeight: 1_481_200n,
    }
  );
  st = p2.state;
  st = approveProposal(st, { address: s2, isUserCall: true }, p2.proposalId);

  // Proposal #3: VETOED SPEND (shows Guardian Veto + clean uncommitment in history)
  const p3 = createProposal(
    st,
    { address: s3, isUserCall: true },
    {
      kind: 'SPEND',
      title: 'Unverified Bridge Liquidity Test',
      summary: 'Experimental transfer paused by Guardian Veto for missing verifier hash',
      recipientStr: cand,
      amountUgnot: 1_000_000n,
      expiryHeight: 1_481_500n,
    }
  );
  st = guardianVeto(
    p3.state,
    { address: guard, isUserCall: true },
    p3.proposalId,
    'Missing deterministic bridge audit attestation'
  );

  return st;
}
