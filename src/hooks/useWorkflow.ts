import { useCallback } from 'react';
import { useWorkflowStore, WorkflowNode } from '../store/workflowStore';
import {
  NodeType,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepData,
  EndNodeData,
  WorkflowNodeData,
} from '../types/workflow';

let nodeIdCounter = 0;

function generateNodeId(): string {
  nodeIdCounter += 1;
  return `node_${Date.now()}_${nodeIdCounter}`;
}

export function createDefaultNode(
  nodeType: NodeType,
  position: { x: number; y: number }
): WorkflowNode {
  const id = generateNodeId();

  const dataMap: Record<NodeType, WorkflowNodeData> = {
    start: {
      nodeType: 'start',
      label: 'Start',
      title: 'Workflow Start',
      metadata: [],
    } as StartNodeData,
    task: {
      nodeType: 'task',
      label: 'Task',
      title: 'New Task',
      description: '',
      assignee: '',
      dueDate: '',
      customFields: [],
    } as TaskNodeData,
    approval: {
      nodeType: 'approval',
      label: 'Approval',
      title: 'Approval Step',
      approverRole: 'Manager',
      autoApproveThreshold: 0,
    } as ApprovalNodeData,
    automated: {
      nodeType: 'automated',
      label: 'Automated',
      title: 'Automated Step',
      actionId: '',
      actionParams: {},
    } as AutomatedStepData,
    end: {
      nodeType: 'end',
      label: 'End',
      endMessage: 'Workflow Complete',
      showSummary: true,
    } as EndNodeData,
  };

  return {
    id,
    type: nodeType,
    position,
    data: dataMap[nodeType],
  };
}

export function useWorkflow() {
  const { addNode, deleteNode, updateNodeData } = useWorkflowStore();

  const handleAddNode = useCallback(
    (nodeType: NodeType, position: { x: number; y: number }) => {
      const node = createDefaultNode(nodeType, position);
      addNode(node);
      return node;
    },
    [addNode]
  );

  return {
    addNode: handleAddNode,
    deleteNode,
    updateNodeData,
  };
}
