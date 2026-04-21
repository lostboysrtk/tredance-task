import { useWorkflowStore } from '../store/workflowStore';

export function serializeWorkflow(): string {
  return useWorkflowStore.getState().exportWorkflow();
}

export function deserializeWorkflow(json: string): void {
  useWorkflowStore.getState().importWorkflow(json);
}

export function downloadWorkflowJSON(filename?: string): void {
  const json = serializeWorkflow();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || 'workflow.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function uploadWorkflowJSON(): Promise<void> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return resolve();
      const reader = new FileReader();
      reader.onload = (ev) => {
        const json = ev.target?.result as string;
        deserializeWorkflow(json);
        resolve();
      };
      reader.readAsText(file);
    };
    input.click();
  });
}
