import { ListOrdered, Trash2, UserRoundPlus } from 'lucide-react';

export default function NameEditorPanel({ isOpen, isPicking, namesCount, namesText, onChange, onClear, }) {
  return (
    <aside
      className={`editor-panel fixed inset-y-0 left-0 z-30 flex w-full max-w-[460px] flex-col transition-transform duration-300 lg:static lg:z-0 lg:w-auto lg:max-w-none lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
    >
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <ListOrdered className="h-6 w-6" strokeWidth={3} />
          <h2 className="panel-title text-[2rem]">Students</h2>
        </div>
        <div className="count-badge">{namesCount}</div>
      </div>

      <div className="editor-body">
        <div className="editor-meta">
          <p className="editor-kicker">Enter names below!</p>
        </div>

        <label className="flex flex-1 flex-col gap-3">
          <textarea
            className="editor-textarea flex-1"
            disabled={isPicking}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Enter names..."
            value={namesText}
          />
        </label>

        <button className="clear-button" disabled={isPicking} onClick={onClear} type="button">
          <Trash2 className="h-5 w-5" strokeWidth={2.6} />
          Clear all names
        </button>
      </div>
    </aside>
  );
}
