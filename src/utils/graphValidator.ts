import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData } from '../types/workflow';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (nodes.length === 0) {
    errors.push('Workflow is empty. Add at least a Start and End node.');
    return { valid: false, errors, warnings };
  }

  const startNodes = nodes.filter((n) => n.data.nodeType === 'start');
  const endNodes = nodes.filter((n) => n.data.nodeType === 'end');

  if (startNodes.length === 0)
    errors.push('Workflow must have exactly one Start node.');
  if (startNodes.length > 1)
    errors.push('Workflow must have only one Start node.');
  if (endNodes.length === 0)
    errors.push('Workflow must have at least one End node.');

  // Check for disconnected nodes
  const connectedNodeIds = new Set<string>();
  edges.forEach((e) => {
    connectedNodeIds.add(e.source);
    connectedNodeIds.add(e.target);
  });
  const disconnected = nodes.filter(
    (n) => !connectedNodeIds.has(n.id) && nodes.length > 1
  );
  disconnected.forEach((n) => {
    const title =
      'title' in n.data ? (n.data as { title: string }).title : n.id;
    warnings.push(`Node "${title}" is not connected.`);
  });

  // Cycle detection (DFS)
  const adjList = new Map<string, string[]>();
  nodes.forEach((n) => adjList.set(n.id, []));
  edges.forEach((e) => adjList.get(e.source)?.push(e.target));

  const visited = new Set<string>();
  const stack = new Set<string>();
  let hasCycle = false;

  function dfs(nodeId: string) {
    if (stack.has(nodeId)) {
      hasCycle = true;
      return;
    }
    if (visited.has(nodeId)) return;
    visited.add(nodeId);
    stack.add(nodeId);
    adjList.get(nodeId)?.forEach(dfs);
    stack.delete(nodeId);
  }

  nodes.forEach((n) => dfs(n.id));
  if (hasCycle)
    errors.push('Workflow contains a cycle. Workflows must be acyclic (DAG).');

  return { valid: errors.length === 0, errors, warnings };
}
