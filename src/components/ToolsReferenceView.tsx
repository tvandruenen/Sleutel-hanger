import { ArrowLeft } from 'lucide-react';
import { SKETCHUP_TOOLS } from '../data/lessonData';
import { ToolIconSvg } from './SketchUpIllustrations';

export function ToolsReferenceView({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Gereedschap-spiekbrief</h1>
          <p className="text-sm text-slate-600">
            Alle knoppen uit de dobbelsteenles, plus 3D Text.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Terug</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {SKETCHUP_TOOLS.map((tool) => (
          <div
            key={tool.id}
            className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-start gap-3"
          >
            <ToolIconSvg toolId={tool.id} className="w-11 h-11 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">{tool.englishName}</h2>
                <span className="text-xs font-mono text-sky-800 font-semibold">
                  Toets: {tool.shortcut}
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-0.5">{tool.dutchSummary}</p>
              <p className="text-xs text-slate-500 mt-1">{tool.keychainUse}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
