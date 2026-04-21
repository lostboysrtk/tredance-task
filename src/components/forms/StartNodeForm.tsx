import { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../../store/workflowStore';
import type { StartNodeData } from '../../types/workflow';
import { Plus, Trash2 } from 'lucide-react';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  metadata: z.array(
    z.object({
      key: z.string().min(1, 'Key required'),
      value: z.string(),
    })
  ),
});

type FormValues = z.infer<typeof schema>;

export function StartNodeForm({
  nodeId,
  data,
}: {
  nodeId: string;
  data: StartNodeData;
}) {
  const { updateNodeData } = useWorkflowStore();

  const { register, watch, control } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: data.title || '',
      metadata: data.metadata || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'metadata',
  });

  useEffect(() => {
    const sub = watch((values) => {
      updateNodeData(nodeId, values as Partial<StartNodeData>);
    });
    return () => sub.unsubscribe();
  }, [watch, nodeId, updateNodeData]);

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="form-label">Workflow Title</label>
        <input {...register('title')} className="form-input" placeholder="e.g. Employee Onboarding" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="form-label !mb-0">Metadata</label>
          <button
            type="button"
            onClick={() => append({ key: '', value: '' })}
            className="text-xs text-brand-orange hover:text-orange-300 flex items-center gap-1 transition-colors"
          >
            <Plus size={12} /> Add Field
          </button>
        </div>
        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 animate-fade-in">
              <input
                {...register(`metadata.${index}.key`)}
                className="form-input flex-1"
                placeholder="Key"
              />
              <input
                {...register(`metadata.${index}.value`)}
                className="form-input flex-1"
                placeholder="Value"
              />
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-white/20 hover:text-red-400 p-1 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {fields.length === 0 && (
            <p className="text-xs text-white/20 italic">No metadata fields added</p>
          )}
        </div>
      </div>
    </form>
  );
}
