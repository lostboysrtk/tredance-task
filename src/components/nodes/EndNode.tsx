import { type NodeProps } from '@xyflow/react';
import { Square } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { EndNodeData } from '../../types/workflow';

export function EndNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as EndNodeData;

  return (
    <BaseNode
      id={id}
      data={nodeData}
      selected={selected}
      icon={<Square size={16} />}
      subtitle={nodeData.showSummary ? 'Shows summary' : undefined}
      showSourceHandle={false}
    />
  );
}
