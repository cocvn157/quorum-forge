import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('QuorumForge Governance Ledger UI', () => {
  it('46. renders seeded KPI metrics, quorum rule, and signer matrix', () => {
    render(<App />);
    expect(screen.getByText('QuorumForge')).toBeInTheDocument();
    expect(screen.getAllByText('2-of-3').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Signer Quorum Approval Matrix/)).toBeInTheDocument();
    expect(screen.getByText('Verified SHA-256')).toBeInTheDocument();
  });

  it('47. advances block height and executes queued Proposal #1 after timelock', () => {
    render(<App />);
    const skipBtn = screen.getByRole('button', { name: /\+10 blks/i });
    fireEvent.click(skipBtn);
    expect(screen.getByText(/READY FOR EXECUTION/)).toBeInTheDocument();

    const execBtn = screen.getByRole('button', { name: /ExecuteAfterTimelock/i });
    fireEvent.click(execBtn);
    expect(screen.getByText(/Executed Proposal #1/)).toBeInTheDocument();
  });

  it('48. blocks double-approval when Signer #1 clicks ApproveProposal on Proposal #1', () => {
    render(<App />);
    const approveBtn = screen.getByRole('button', { name: /ApproveProposal/i });
    fireEvent.click(approveBtn);
    expect(screen.getByText(/already approved/)).toBeInTheDocument();
  });

  it('49. switches to Render(path) Explorer and navigates to :safety', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Render\(path\) Explorer/i }));
    fireEvent.click(screen.getByRole('button', { name: ':safety' }));
    expect(screen.getByText(/Constitutional Security Invariants/)).toBeInTheDocument();
  });

  it('50. runs all 6 Adversarial Safety Lab threat vectors and shows deterministic aborts', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Adversarial Safety Lab/i }));
    fireEvent.click(screen.getByRole('button', { name: /Run All 6 Vectors/i }));
    const blockedBadges = screen.getAllByText(/BLOCKED:/);
    expect(blockedBadges.length).toBe(6);
  });

  it('51. opens gnokey CLI & Gno Source tab showing tavern-builder onyx-1 commands', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /gnokey CLI & Gno Source/i }));
    expect(screen.getByText(/PowerShell gnokey CLI Generator/)).toBeInTheDocument();
    expect(screen.getAllByText(/tavern-builder/).length).toBeGreaterThan(0);
  });
});
