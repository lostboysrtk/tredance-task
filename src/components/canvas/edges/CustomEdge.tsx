import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type EdgeProps,
} from '@xyflow/react';
import { useWorkflowStore } from '../../../store/workflowStore';
import { X } from 'lucide-react';

export function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
}: EdgeProps) {
  const { deleteEdge } = useWorkflowStore();

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        path={edgePath}
        style={{
          ...style,
          stroke: 'rgba(255, 255, 255, 0.15)',
          strokeWidth: 2,
          strokeDasharray: '6 4',
        }}
      />
      {/* Animated overlay */}
      <path
        d={edgePath}
        fill="none"
        stroke="rgba(249, 115, 22, 0.3)"
        strokeWidth={2}
        strokeDasharray="6 4"
        style={{
          animation: 'dashmove 1s linear infinite',
        }}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <button
            onClick={() => deleteEdge(id)}
            className="w-5 h-5 rounded-full bg-[#1C2333] border border-white/10 text-white/30
                       hover:bg-red-500/80 hover:text-white hover:border-red-500/50 hover:scale-125
                       flex items-center justify-center transition-all duration-150"
          >
            <X size={10} />
          </button>
        </div>
      </EdgeLabelRenderer>
      <style>{`
        @keyframes dashmove {
          to { stroke-dashoffset: -20; }
        }
      `}</style>
    </>
  );
}
