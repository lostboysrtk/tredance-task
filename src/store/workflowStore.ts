import { create } from 'zustand';
import {
  Node,
  Edge,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from '@xyflow/react';
import { WorkflowNodeData } from '../types/workflow';

export type WorkflowNode = Node<WorkflowNodeData>;

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  workflowName: string;

  // Actions
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (node: WorkflowNode) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  deleteEdge: (edgeId: string) => void;
  setSelectedNode: (nodeId: string | null) => void;
  setWorkflowName: (name: string) => void;
  exportWorkflow: () => string;
  importWorkflow: (json: string) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  workflowName: 'New HR Workflow',

  onNodesChange: (changes: NodeChange[]) =>
    set((s) => ({
      nodes: applyNodeChanges(changes, s.nodes) as WorkflowNode[],
    })),

  onEdgesChange: (changes: EdgeChange[]) =>
    set((s) => ({
      edges: applyEdgeChanges(changes, s.edges),
    })),

  onConnect: (connection: Connection) =>
    set((s) => ({
      edges: addEdge(
        { ...connection, animated: true, type: 'custom' },
        s.edges
      ),
    })),

  addNode: (node) => set((s) => ({ nodes: [...s.nodes, node] })),

  updateNodeData: (nodeId, data) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData }
          : n
      ),
    })),

  deleteNode: (nodeId) =>
    set((s) => ({
      nodes: s.nodes.filter((n) => n.id !== nodeId),
      edges: s.edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
      selectedNodeId: s.selectedNodeId === nodeId ? null : s.selectedNodeId,
    })),

  deleteEdge: (edgeId) =>
    set((s) => ({ edges: s.edges.filter((e) => e.id !== edgeId) })),

  setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),

  setWorkflowName: (name) => set({ workflowName: name }),

  exportWorkflow: () => {
    const { nodes, edges, workflowName } = get();
    return JSON.stringify({ workflowName, nodes, edges }, null, 2);
  },

  importWorkflow: (json) => {
    try {
      const { workflowName, nodes, edges } = JSON.parse(json);
      set({ workflowName, nodes, edges, selectedNodeId: null });
    } catch (e) {
      console.error('Invalid workflow JSON', e);
    }
  },
}));
