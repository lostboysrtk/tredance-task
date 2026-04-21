import { Play, ClipboardList, ShieldCheck, Zap, Square } from 'lucide-react';
import type { NodeType } from '../../types/workflow';

interface PaletteNodeConfig {
  type: NodeType;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const PALETTE_NODES: PaletteNodeConfig[] = [
  {
    type: 'start',
    label: 'Start',
    description: 'Entry point of the workflow',
    icon: <Play size={18} />,
    color: '#22C55E',
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Manual task for an assignee',
    icon: <ClipboardList size={18} />,
    color: '#3B82F6',
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Requires manager sign-off',
    icon: <ShieldCheck size={18} />,
    color: '#A855F7',
  },
  {
    type: 'automated',
    label: 'Automated',
    description: 'Run an automation action',
    icon: <Zap size={18} />,
    color: '#F59E0B',
  },
  {
    type: 'end',
    label: 'End',
    description: 'Terminal node of the flow',
    icon: <Square size={18} />,
    color: '#EF4444',
  },
];

export function NodePalette() {
  const onDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.setData('application/reactflow', nodeType);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-[220px] shrink-0 bg-brand-surface border-r border-white/[0.06] flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/[0.06]">
        <h2 className="text-xs font-semibold text-white/50 uppercase tracking-widest">
          Node Palette
        </h2>
      </div>

      {/* Nodes */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {PALETTE_NODES.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            className="palette-item"
            style={{ borderLeftWidth: '3px', borderLeftColor: node.color }}
          >
            <div
              className="shrink-0 p-1.5 rounded-lg"
              style={{ backgroundColor: `${node.color}15`, color: node.color }}
            >
              {node.icon}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white/80">{node.label}</div>
              <div className="text-[11px] text-white/30 leading-tight">
                {node.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <p className="text-[10px] text-white/20 text-center">
          Drag nodes onto the canvas
        </p>
      </div>
    </aside>
  );
}
