export default function SecretRigModal({
  isOpen,
  isCustomMode,
  customText,
  onChange,
  onClear,
  onClose,
  onToggleCustomMode,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="rig-modal-panel flex max-h-[90vh] w-full max-w-xl flex-col gap-5 px-6 py-6">
        <div>
          <p className="eyebrow mb-2 text-[11px]">Hidden control</p>
          <h3 className="panel-title text-3xl md:text-4xl">Custom winners queue</h3>
          <p className="mt-2 text-sm font-medium text-slate-700">
            Names here win in order before the random pool is used.
          </p>
          <p className="mt-2 text-sm font-black uppercase tracking-wide text-slate-900">
            Custom mode: {isCustomMode ? 'Enabled' : 'Disabled'}
          </p>
        </div>

        <textarea
          className="editor-textarea min-h-[220px]"
          onChange={(event) => onChange(event.target.value)}
          placeholder="Enter one name per line..."
          value={customText}
        />

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            className={`${isCustomMode ? 'accent-button' : 'secondary-button'} flex-1`}
            onClick={onToggleCustomMode}
            type="button"
          >
            {isCustomMode ? 'Disable custom mode' : 'Enable custom mode'}
          </button>
          <button className="secondary-button flex-1" onClick={onClear} type="button">
            Clear queue
          </button>
          <button className="accent-button flex-1" onClick={onClose} type="button">
            Close and save
          </button>
        </div>
      </div>
    </div>
  );
}
