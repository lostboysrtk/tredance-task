import { useWorkflowStore } from '../../store/workflowStore';
import {
  downloadWorkflowJSON,
  uploadWorkflowJSON,
} from '../../utils/workflowSerializer';
import {
  Download,
  Upload,
  FlaskConical,
  Workflow,
} from 'lucide-react';
import { toast } from 'sonner';

interface TopNavProps {
  onToggleSandbox: () => void;
  sandboxOpen: boolean;
}

export function TopNav({ onToggleSandbox, sandboxOpen }: TopNavProps) {
  const { workflowName, setWorkflowName } = useWorkflowStore();

  const handleExport = () => {
    downloadWorkflowJSON(`${workflowName.replace(/\s+/g, '_').toLowerCase()}.json`);
    toast.success('Workflow exported successfully');
  };

  const handleImport = async () => {
    await uploadWorkflowJSON();
    toast.success('Workflow imported successfully');
  };

  return (
    <nav className="h-14 shrink-0 bg-brand-surface border-b border-white/[0.06] flex items-center justify-between px-5">
      {/* Left: Logo + Workflow Name */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-orange to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Workflow size={16} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-orange/70">
              Tredence
            </span>
            <span className="text-[10px] text-white/25 -mt-0.5 tracking-wider">
              HR WORKFLOW DESIGNER
            </span>
          </div>
        </div>

        <div className="h-6 w-px bg-white/[0.06] mx-1" />

        <input
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          className="bg-transparent border-none outline-none text-sm font-semibold text-white/80
                     hover:text-white focus:text-white transition-colors
                     border-b border-transparent hover:border-white/10 focus:border-brand-orange/40
                     px-2 py-1 rounded"
          style={{ minWidth: '180px' }}
        />
      </div>

      {/* Right: Action buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleImport}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
                     text-white/50 hover:text-white/80 hover:bg-white/5 transition-all"
        >
          <Upload size={14} />
          Import
        </button>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
                     text-white/50 hover:text-white/80 hover:bg-white/5 transition-all"
        >
          <Download size={14} />
          Export
        </button>

        <div className="h-5 w-px bg-white/[0.06] mx-1" />

        <button
          onClick={onToggleSandbox}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all
            ${
              sandboxOpen
                ? 'bg-brand-orange text-white shadow-lg shadow-orange-500/20'
                : 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20 hover:bg-brand-orange/20'
            }`}
        >
          <FlaskConical size={14} />
          Test Workflow
        </button>
      </div>
    </nav>
  );
}
