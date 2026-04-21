import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../../store/workflowStore';
import { useAutomations } from '../../hooks/useAutomations';
import type { AutomatedStepData } from '../../types/workflow';
import { Loader2 } from 'lucide-react';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  actionId: z.string(),
  actionParams: z.record(z.string(), z.string()),
});

type FormValues = z.infer<typeof schema>;

export function AutomatedStepNodeForm({
  nodeId,
  data,
}: {
  nodeId: string;
  data: AutomatedStepData;
}) {
  const { updateNodeData } = useWorkflowStore();
  const { automations, loading, error } = useAutomations();

  const { register, watch, setValue } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: data.title || '',
      actionId: data.actionId || '',
      actionParams: data.actionParams || {},
    },
  });

  useEffect(() => {
    const sub = watch((values) => {
      updateNodeData(nodeId, values as Partial<AutomatedStepData>);
    });
    return () => sub.unsubscribe();
  }, [watch, nodeId, updateNodeData]);

  const selectedActionId = watch('actionId');
  const selectedAction = automations.find((a) => a.id === selectedActionId);

  // When action changes, reset params
  const handleActionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newActionId = e.target.value;
    setValue('actionId', newActionId);
    const action = automations.find((a) => a.id === newActionId);
    if (action) {
      const newParams: Record<string, string> = {};
      action.params.forEach((p) => {
        newParams[p] = '';
      });
      setValue('actionParams', newParams);
    } else {
      setValue('actionParams', {});
    }
  };

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="form-label">Step Title</label>
        <input {...register('title')} className="form-input" placeholder="e.g. Send Welcome Email" />
      </div>

      <div>
        <label className="form-label">Automation Action</label>
        {loading ? (
          <div className="flex items-center gap-2 text-xs text-white/30 py-2">
            <Loader2 size={14} className="animate-spin" /> Loading automations…
          </div>
        ) : error ? (
          <div className="text-xs text-red-400 py-2">Failed to load automations</div>
        ) : (
          <select
            value={selectedActionId}
            onChange={handleActionChange}
            className="form-select"
          >
            <option value="">Select an action…</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && (
        <div className="space-y-3 animate-fade-in">
          <label className="form-label">Action Parameters</label>
          {selectedAction.params.map((param) => (
            <div key={param}>
              <label className="text-[11px] text-white/40 capitalize mb-1 block">
                {param.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                value={watch(`actionParams.${param}`) || ''}
                onChange={(e) => {
                  const currentParams = watch('actionParams') || {};
                  setValue('actionParams', {
                    ...currentParams,
                    [param]: e.target.value,
                  });
                }}
                className="form-input"
                placeholder={`Enter ${param}…`}
              />
            </div>
          ))}
        </div>
      )}
    </form>
  );
}
