import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../../store/workflowStore';
import type { ApprovalNodeData } from '../../types/workflow';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  approverRole: z.enum(['Manager', 'HRBP', 'Director']),
  autoApproveThreshold: z.coerce.number().min(0).max(100),
});

type FormValues = z.infer<typeof schema>;

export function ApprovalNodeForm({
  nodeId,
  data,
}: {
  nodeId: string;
  data: ApprovalNodeData;
}) {
  const { updateNodeData } = useWorkflowStore();

  const { register, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: data.title || '',
      approverRole: data.approverRole || 'Manager',
      autoApproveThreshold: data.autoApproveThreshold || 0,
    },
  });

  useEffect(() => {
    const sub = watch((values) => {
      updateNodeData(nodeId, values as Partial<ApprovalNodeData>);
    });
    return () => sub.unsubscribe();
  }, [watch, nodeId, updateNodeData]);

  const thresholdValue = watch('autoApproveThreshold');

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="form-label">Approval Title</label>
        <input {...register('title')} className="form-input" placeholder="e.g. Manager Approval" />
      </div>

      <div>
        <label className="form-label">Approver Role</label>
        <select {...register('approverRole')} className="form-select">
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
        </select>
      </div>

      <div>
        <label className="form-label">
          Auto-Approve Threshold
          <span className="text-white/30 ml-2 normal-case tracking-normal">
            ({thresholdValue || 0}%)
          </span>
        </label>
        <input
          {...register('autoApproveThreshold')}
          type="range"
          min={0}
          max={100}
          className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                     [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125"
        />
        <div className="flex justify-between text-[10px] text-white/20 mt-1">
          <span>Manual</span>
          <span>Auto-approve</span>
        </div>
      </div>

      {(thresholdValue || 0) > 0 && (
        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300/70 animate-fade-in">
          ⚠️ Requests below {thresholdValue}% risk score will be auto-approved without manual review.
        </div>
      )}
    </form>
  );
}
