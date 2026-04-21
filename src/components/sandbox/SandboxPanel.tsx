import { useWorkflowStore } from '../../store/workflowStore';
import { useSimulate } from '../../hooks/useSimulate';
import { validateWorkflow } from '../../utils/graphValidator';
import { ExecutionLog } from './ExecutionLog';
import { toast } from 'sonner';
import {
  Play,
  Loader2,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

interface SandboxPanelProps {
  open: boolean;
  onClose: () => void;
}

export function SandboxPanel({ open, onClose }: SandboxPanelProps) {
  const { nodes, edges } = useWorkflowStore();
  const { simulate, result, loading, error, reset } = useSimulate();

  const handleRun = async () => {
    // Validate first
    const validation = validateWorkflow(nodes, edges);

    if (validation.warnings.length > 0) {
      validation.warnings.forEach((w) => toast.warning(w));
    }

    if (!validation.valid) {
      validation.errors.forEach((e) => toast.error(e));
      return;
    }

    // Run simulation
    await simulate(nodes, edges);
  };

  return (
    <div
      className="shrink-0 bg-brand-surface border-t border-white/[0.06] transition-all duration-300 ease-in-out overflow-hidden"
      style={{ height: open ? '320px' : '0px' }}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="px-5 py-2.5 border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest">
              Sandbox
            </h3>
            {result && (
              <span className="flex items-center gap-1 text-[10px] text-green-400/70 font-medium animate-fade-in">
                <CheckCircle2 size={10} />
                {result.summary}
              </span>
            )}
            {error && (
              <span className="flex items-center gap-1 text-[10px] text-red-400/70 font-medium animate-fade-in">
                <AlertTriangle size={10} />
                {error}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={reset}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium
                           text-white/40 hover:text-white/60 hover:bg-white/5 transition-all"
              >
                <RotateCcw size={11} />
                Reset
              </button>
            )}

            <button
              onClick={handleRun}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold
                         bg-brand-orange text-white hover:bg-orange-500 disabled:opacity-50
                         disabled:cursor-not-allowed transition-all shadow-sm shadow-orange-500/20"
            >
              {loading ? (
                <>
                  <Loader2 size={12} className="animate-spin" />
                  Running…
                </>
              ) : (
                <>
                  <Play size={12} />
                  Run Workflow
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="text-white/20 hover:text-white/50 p-1 rounded hover:bg-white/5 transition-all ml-1"
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center animate-fade-in">
                <Loader2 size={28} className="animate-spin text-brand-orange mx-auto mb-2" />
                <p className="text-sm text-white/30">Simulating workflow…</p>
              </div>
            </div>
          )}

          {!loading && !result && !error && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-sm text-white/20">
                  Click <span className="text-brand-orange/60 font-medium">Run Workflow</span> to simulate execution
                </p>
                <p className="text-xs text-white/10 mt-1">
                  The workflow will be validated before running
                </p>
              </div>
            </div>
          )}

          {result && <ExecutionLog steps={result.steps} />}
        </div>
      </div>
    </div>
  );
}
