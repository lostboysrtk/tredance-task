import { type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { StartNodeData } from '../../types/workflow';

export function StartNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as StartNodeData;
  const metaCount = nodeData.metadata?.length || 0;

  return (
    <BaseNode
      id={id}
      data={nodeData}
      selected={selected}
      icon={<Play size={16} />}
      subtitle={metaCount > 0 ? `${metaCount} metadata field${metaCount > 1 ? 's' : ''}` : undefined}
      showTargetHandle={false}
    />
  );
}
