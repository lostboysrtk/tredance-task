import { type NodeProps } from '@xyflow/react';
import { ClipboardList } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { TaskNodeData } from '../../types/workflow';

export function TaskNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as TaskNodeData;

  return (
    <BaseNode
      id={id}
      data={nodeData}
      selected={selected}
      icon={<ClipboardList size={16} />}
      subtitle={nodeData.assignee ? `Assigned to ${nodeData.assignee}` : 'Unassigned'}
    />
  );
}
