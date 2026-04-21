import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../../store/workflowStore';
import type { EndNodeData } from '../../types/workflow';

const schema = z.object({
  endMessage: z.string().min(1, 'End message is required'),
  showSummary: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export function EndNodeForm({
  nodeId,
  data,
}: {
  nodeId: string;
  data: EndNodeData;
}) {
  const { updateNodeData } = useWorkflowStore();

  const { register, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      endMessage: data.endMessage || '',
      showSummary: data.showSummary ?? true,
    },
  });

  useEffect(() => {
    const sub = watch((values) => {
      updateNodeData(nodeId, values as Partial<EndNodeData>);
    });
    return () => sub.unsubscribe();
  }, [watch, nodeId, updateNodeData]);

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="form-label">End Message</label>
        <textarea
          {...register('endMessage')}
          className="form-input min-h-[72px] resize-none"
          placeholder="e.g. Onboarding process completed successfully"
          rows={3}
        />
      </div>

      <div className="flex items-center gap-3">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            {...register('showSummary')}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer
                          peer-checked:after:translate-x-full peer-checked:after:border-white
                          after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                          after:bg-white/50 after:rounded-full after:h-4 after:w-4 after:transition-all
                          peer-checked:bg-green-500/50 peer-checked:after:bg-green-400" />
        </label>
        <span className="text-sm text-white/60">Show workflow summary at end</span>
      </div>
    </form>
  );
}
