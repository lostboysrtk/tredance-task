import { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../../store/workflowStore';
import type { TaskNodeData } from '../../types/workflow';
import { Plus, Trash2 } from 'lucide-react';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string(),
  assignee: z.string(),
  dueDate: z.string(),
  customFields: z.array(
    z.object({
      key: z.string().min(1, 'Key required'),
      value: z.string(),
    })
  ),
});

type FormValues = z.infer<typeof schema>;

export function TaskNodeForm({
  nodeId,
  data,
}: {
  nodeId: string;
  data: TaskNodeData;
}) {
  const { updateNodeData } = useWorkflowStore();

  const { register, watch, control } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: data.title || '',
      description: data.description || '',
      assignee: data.assignee || '',
      dueDate: data.dueDate || '',
      customFields: data.customFields || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customFields',
  });

  useEffect(() => {
    const sub = watch((values) => {
      updateNodeData(nodeId, values as Partial<TaskNodeData>);
    });
    return () => sub.unsubscribe();
  }, [watch, nodeId, updateNodeData]);

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="form-label">Task Title</label>
        <input {...register('title')} className="form-input" placeholder="e.g. Complete I-9 Form" />
      </div>

      <div>
        <label className="form-label">Description</label>
        <textarea
          {...register('description')}
          className="form-input min-h-[72px] resize-none"
          placeholder="Describe the task..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="form-label">Assignee</label>
          <input {...register('assignee')} className="form-input" placeholder="e.g. John Doe" />
        </div>
        <div>
          <label className="form-label">Due Date</label>
          <input
            {...register('dueDate')}
            type="date"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="form-label !mb-0">Custom Fields</label>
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
                {...register(`customFields.${index}.key`)}
                className="form-input flex-1"
                placeholder="Key"
              />
              <input
                {...register(`customFields.${index}.value`)}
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
            <p className="text-xs text-white/20 italic">No custom fields added</p>
          )}
        </div>
      </div>
    </form>
  );
}
