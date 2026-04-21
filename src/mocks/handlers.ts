import { http, HttpResponse } from 'msw';

const automations = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create JIRA Ticket', params: ['project', 'summary', 'assignee'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
];

function getStepMessage(data: Record<string, unknown>): string {
  switch (data.nodeType) {
    case 'start':
      return `Workflow triggered: ${data.title || 'Untitled'}`;
    case 'task':
      return `Task assigned to ${data.assignee || 'unassigned'}: ${data.title}`;
    case 'approval':
      return `Awaiting approval from ${data.approverRole || 'Manager'} (threshold: ${data.autoApproveThreshold || 0})`;
    case 'automated':
      return `Executing action: ${data.actionId || 'none'}`;
    case 'end':
      return (data.endMessage as string) || 'Workflow complete';
    default:
      return 'Step executed';
  }
}

export const handlers = [
  http.get('/automations', () => {
    return HttpResponse.json(automations);
  }),

  http.post('/simulate', async ({ request }) => {
    const body = (await request.json()) as { nodes: Array<{ id: string; data: Record<string, unknown> }>; edges: unknown[] };
    const { nodes } = body;

    // Simulate a delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    const steps = nodes.map((node, index: number) => ({
      nodeId: node.id,
      nodeType: node.data.nodeType,
      label: (node.data.title as string) || (node.data.label as string) || (node.data.endMessage as string) || 'Step',
      status:
        index === nodes.length - 1
          ? 'success'
          : node.data.nodeType === 'approval' && (node.data.autoApproveThreshold as number) > 0
            ? 'warning'
            : 'success',
      message: getStepMessage(node.data),
      timestamp: new Date(Date.now() + index * 1500).toISOString(),
    }));

    return HttpResponse.json({
      success: true,
      steps,
      summary: `Workflow completed successfully. ${nodes.length} steps executed.`,
    });
  }),
];
