import { useWorkflowStore } from '../../store/workflowStore';
import { StartNodeForm } from '../forms/StartNodeForm';
import { TaskNodeForm } from '../forms/TaskNodeForm';
import { ApprovalNodeForm } from '../forms/ApprovalNodeForm';
import { AutomatedStepNodeForm } from '../forms/AutomatedStepNodeForm';
import { EndNodeForm } from '../forms/EndNodeForm';
import { NODE_COLORS } from '../nodes/BaseNode';
import { Trash2, X, MousePointerClick } from 'lucide-react';
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepData,
  EndNodeData,
} from '../../types/workflow';

export function ConfigPanel() {
  const { nodes, selectedNodeId, setSelectedNode, deleteNode } =
    useWorkflowStore();

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <aside className="w-[300px] shrink-0 bg-brand-surface border-l border-white/[0.06] flex flex-col items-center justify-center">
        <div className="text-center px-6">
          <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-3">
            <MousePointerClick size={20} className="text-white/20" />
          </div>
          <p className="text-sm text-white/30 font-medium">Select a node</p>
          <p className="text-xs text-white/15 mt-1">
            Click on any node in the canvas to configure it
          </p>
        </div>
      </aside>
    );
  }

  const { data } = selectedNode;
  const color = NODE_COLORS[data.nodeType] || '#6B7280';

  const renderForm = () => {
    switch (data.nodeType) {
      case 'start':
        return (
          <StartNodeForm
            key={selectedNode.id}
            nodeId={selectedNode.id}
            data={data as StartNodeData}
          />
        );
      case 'task':
        return (
          <TaskNodeForm
            key={selectedNode.id}
            nodeId={selectedNode.id}
            data={data as TaskNodeData}
          />
        );
      case 'approval':
        return (
          <ApprovalNodeForm
            key={selectedNode.id}
            nodeId={selectedNode.id}
            data={data as ApprovalNodeData}
          />
        );
      case 'automated':
        return (
          <AutomatedStepNodeForm
            key={selectedNode.id}
            nodeId={selectedNode.id}
            data={data as AutomatedStepData}
          />
        );
      case 'end':
        return (
          <EndNodeForm
            key={selectedNode.id}
            nodeId={selectedNode.id}
            data={data as EndNodeData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <aside className="w-[300px] shrink-0 bg-brand-surface border-l border-white/[0.06] flex flex-col animate-slide-right">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: color }}
          />
          <h2 className="text-xs font-semibold text-white/50 uppercase tracking-widest">
            {data.nodeType} Node
          </h2>
        </div>
        <button
          onClick={() => setSelectedNode(null)}
          className="text-white/20 hover:text-white/50 transition-colors p-1 rounded hover:bg-white/5"
        >
          <X size={14} />
        </button>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4">{renderForm()}</div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <button
          onClick={() => {
            deleteNode(selectedNode.id);
            setSelectedNode(null);
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg
                     bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium
                     hover:bg-red-500/20 hover:border-red-500/30 transition-all"
        >
          <Trash2 size={14} />
          Delete Node
        </button>
      </div>
    </aside>
  );
}
