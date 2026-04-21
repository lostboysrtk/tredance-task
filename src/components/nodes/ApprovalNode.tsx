import { type NodeProps } from '@xyflow/react';
import { ShieldCheck } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { ApprovalNodeData } from '../../types/workflow';

export function ApprovalNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as ApprovalNodeData;

  return (
    <BaseNode
      id={id}
      data={nodeData}
      selected={selected}
      icon={<ShieldCheck size={16} />}
      subtitle={`Approver: ${nodeData.approverRole || 'Manager'}`}
    />
  );
}
