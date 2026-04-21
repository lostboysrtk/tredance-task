import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import type { SimulationStep } from '../../types/workflow';

const NODE_COLORS: Record<string, string> = {
  start: '#22C55E',
  task: '#3B82F6',
  approval: '#A855F7',
  automated: '#F59E0B',
  end: '#EF4444',
};

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: '#22C55E',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  warning: {
    icon: AlertTriangle,
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  error: {
    icon: XCircle,
    color: '#EF4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
};

export function ExecutionLog({ steps }: { steps: SimulationStep[] }) {
  return (
    <div className="divide-y divide-white/[0.04]">
      {steps.map((step, index) => {
        const config = statusConfig[step.status];
        const StatusIcon = config.icon;
        const nodeColor = NODE_COLORS[step.nodeType] || '#6B7280';

        return (
          <div
            key={step.nodeId}
            className="timeline-step"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            {/* Status icon */}
            <div
              className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mt-0.5"
              style={{ backgroundColor: config.bgColor }}
            >
              <StatusIcon size={14} style={{ color: config.color }} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
                  style={{
                    color: nodeColor,
                    backgroundColor: `${nodeColor}15`,
                  }}
                >
                  {step.nodeType}
                </span>
                <span className="text-sm font-medium text-white/80 truncate">
                  {step.label}
                </span>
              </div>
              <p className="text-xs text-white/40 font-mono">{step.message}</p>
            </div>

            {/* Timestamp */}
            <div className="shrink-0 text-[10px] text-white/20 font-mono mt-1">
              {new Date(step.timestamp).toLocaleTimeString()}
            </div>
          </div>
        );
      })}
    </div>
  );
}
