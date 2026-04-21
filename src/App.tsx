import { useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { Toaster } from 'sonner';
import { TopNav } from './components/layout/TopNav';
import { NodePalette } from './components/layout/NodePalette';
import { ConfigPanel } from './components/layout/ConfigPanel';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { SandboxPanel } from './components/sandbox/SandboxPanel';

export default function App() {
  const [sandboxOpen, setSandboxOpen] = useState(false);

  return (
    <ReactFlowProvider>
      <div className="h-screen flex flex-col bg-brand-navy text-white font-sans overflow-hidden">
        <TopNav
          onToggleSandbox={() => setSandboxOpen((v) => !v)}
          sandboxOpen={sandboxOpen}
        />

        <div className="flex flex-1 overflow-hidden">
          <NodePalette />
          <WorkflowCanvas />
          <ConfigPanel />
        </div>

        <SandboxPanel
          open={sandboxOpen}
          onClose={() => setSandboxOpen(false)}
        />
      </div>

      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: '#1C2333',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#fff',
            fontFamily: 'DM Sans, system-ui, sans-serif',
            fontSize: '13px',
          },
        }}
      />
    </ReactFlowProvider>
  );
}
