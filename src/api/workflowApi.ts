import { AutomationAction, SimulateResponse } from '../types/workflow';

export async function fetchAutomations(): Promise<AutomationAction[]> {
  const res = await fetch('/automations');
  if (!res.ok) throw new Error('Failed to fetch automations');
  return res.json();
}

export async function simulateWorkflow(
  nodes: unknown[],
  edges: unknown[]
): Promise<SimulateResponse> {
  const res = await fetch('/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, edges }),
  });
  if (!res.ok) throw new Error('Simulation failed');
  return res.json();
}
