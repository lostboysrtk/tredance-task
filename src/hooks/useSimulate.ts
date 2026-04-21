import { useState, useCallback } from 'react';
import { SimulateResponse } from '../types/workflow';
import { simulateWorkflow } from '../api/workflowApi';

export function useSimulate() {
  const [result, setResult] = useState<SimulateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const simulate = useCallback(async (nodes: unknown[], edges: unknown[]) => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      const data = await simulateWorkflow(nodes, edges);
      setResult(data);
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Simulation failed';
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { simulate, result, loading, error, reset };
}
