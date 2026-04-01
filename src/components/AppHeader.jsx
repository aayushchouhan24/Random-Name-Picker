import { Edit3, Trophy, X } from 'lucide-react';

export default function AppHeader({ isEditorOpen, onToggleEditor }) {
  return (
    <header className="app-header relative z-20 mx-auto flex w-full max-w-[2048px] items-center justify-between gap-4 border-b-4 border-slate-950 bg-white px-6 py-5">
        <div className="flex min-w-0 items-center gap-4">
          <div className="icon-block">
            <Trophy className="h-8 w-8 text-white" strokeWidth={2.6} />
          </div>

          <div className="min-w-0">
            <h1 className="title-outline text-3xl uppercase sm:text-4xl md:text-5xl">
              Cohort Student
            </h1>
          </div>
        </div>

        <button className="control-button lg:hidden" onClick={onToggleEditor} type="button">
          {isEditorOpen ? <X className="h-5 w-5" strokeWidth={3} /> : <Edit3 className="h-5 w-5" strokeWidth={3} />}
          {isEditorOpen ? 'Close' : 'Edit'}
        </button>
    </header>
  );
}
