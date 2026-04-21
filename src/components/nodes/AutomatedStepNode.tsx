import { type NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { AutomatedStepData } from '../../types/workflow';

export function AutomatedStepNode({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as AutomatedStepData;

  return (
    <BaseNode
      id={id}
      data={nodeData}
      selected={selected}
      icon={<Zap size={16} />}
      subtitle={nodeData.actionId ? `Action: ${nodeData.actionId}` : 'No action configured'}
    />
  );
}
