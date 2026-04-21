import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  useReactFlow,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowStore } from '../../store/workflowStore';
import { createDefaultNode } from '../../hooks/useWorkflow';
import { StartNode } from '../nodes/StartNode';
import { TaskNode } from '../nodes/TaskNode';
import { ApprovalNode } from '../nodes/ApprovalNode';
import { AutomatedStepNode } from '../nodes/AutomatedStepNode';
import { EndNode } from '../nodes/EndNode';
import { CustomEdge } from './edges/CustomEdge';
import { GripVertical } from 'lucide-react';
import type { NodeType } from '../../types/workflow';

const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
};

export function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNode,
  } = useWorkflowStore();

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const nodeType = e.dataTransfer.getData('application/reactflow');
      if (!nodeType) return;

      const position = screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });

      const newNode = createDefaultNode(nodeType as NodeType, position);
      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div ref={reactFlowWrapper} className="flex-1 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        snapToGrid
        snapGrid={[20, 20]}
        connectionLineStyle={{ stroke: '#F97316', strokeWidth: 2 }}
        defaultEdgeOptions={{ animated: true, type: 'custom' }}
        proOptions={{ hideAttribution: true }}
        className="!bg-brand-navy"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="rgba(255, 255, 255, 0.04)"
        />
        <Controls
          showInteractive={false}
          className="!bottom-4 !left-4"
        />
        <MiniMap
          nodeColor={(node) => {
            const colors: Record<string, string> = {
              start: '#22C55E',
              task: '#3B82F6',
              approval: '#A855F7',
              automated: '#F59E0B',
              end: '#EF4444',
            };
            return colors[node.type || ''] || '#6B7280';
          }}
          maskColor="rgba(13, 17, 23, 0.8)"
          className="!bottom-4 !right-4"
          pannable
          zoomable
        />
      </ReactFlow>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] border-dashed flex items-center justify-center mx-auto mb-4">
              <GripVertical size={24} className="text-white/15" />
            </div>
            <p className="text-sm font-medium text-white/25">
              Drag nodes from the left panel to begin
            </p>
            <p className="text-xs text-white/15 mt-1">
              Connect nodes by dragging between handles
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
