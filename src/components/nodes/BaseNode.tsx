import { Handle, Position, type NodeProps } from '@xyflow/react';
import { useWorkflowStore } from '../../store/workflowStore';
import { Trash2 } from 'lucide-react';
import type { WorkflowNodeData } from '../../types/workflow';

const NODE_COLORS: Record<string, string> = {
  start: '#22C55E',
  task: '#3B82F6',
  approval: '#A855F7',
  automated: '#F59E0B',
  end: '#EF4444',
};

interface BaseNodeComponentProps {
  id: string;
  data: WorkflowNodeData;
  selected?: boolean;
  icon: React.ReactNode;
  subtitle?: string;
  showTargetHandle?: boolean;
  showSourceHandle?: boolean;
}

export function BaseNode({
  id,
  data,
  selected,
  icon,
  subtitle,
  showTargetHandle = true,
  showSourceHandle = true,
}: BaseNodeComponentProps) {
  const { deleteNode, setSelectedNode } = useWorkflowStore();
  const color = NODE_COLORS[data.nodeType] || '#6B7280';

  return (
    <div
      onClick={() => setSelectedNode(id)}
      className={`group relative min-w-[200px] max-w-[240px] rounded-xl bg-[#1C2333]/90 backdrop-blur-sm border transition-all duration-200 cursor-pointer
        ${
          selected
            ? 'border-orange-400/70 shadow-lg shadow-orange-500/10 scale-[1.02]'
            : 'border-white/[0.08] hover:border-white/20 hover:shadow-md hover:shadow-black/20'
        }`}
      style={{ borderLeftWidth: '3px', borderLeftColor: color }}
    >
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !bg-white/20 !border-2 !border-white/40 hover:!bg-white/40 !-top-1.5 !rounded-full"
        />
      )}

      <div className="p-3 flex items-start gap-3">
        <div
          className="mt-0.5 shrink-0 p-1.5 rounded-lg"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div
            className="text-[10px] font-semibold uppercase tracking-widest mb-0.5"
            style={{ color: `${color}99` }}
          >
            {data.nodeType}
          </div>
          <div className="text-sm font-semibold text-white/90 truncate">
            {'title' in data && data.title
              ? data.title
              : 'endMessage' in data && data.endMessage
                ? data.endMessage
                : data.label}
          </div>
          {subtitle && (
            <div className="text-[11px] text-white/35 truncate mt-0.5">
              {subtitle}
            </div>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteNode(id);
          }}
          className="opacity-0 group-hover:opacity-100 hover:text-red-400 text-white/20 transition-all p-1 rounded hover:bg-white/5"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-white/20 !border-2 !border-white/40 hover:!bg-white/40 !-bottom-1.5 !rounded-full"
        />
      )}
    </div>
  );
}

// Re-export for convenience
export { NODE_COLORS };
export type { BaseNodeComponentProps };
