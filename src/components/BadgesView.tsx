import { ArrowLeft, Award, CheckCircle2 } from 'lucide-react';
import { BADGES } from '../data/lessonData';

interface BadgesViewProps {
  unlockedBadgeIds: string[];
  completedStepsCount: number;
  totalStepsCount: number;
  onBack: () => void;
}

export function BadgesView({
  unlockedBadgeIds,
  completedStepsCount,
  totalStepsCount,
  onBack,
}: BadgesViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Jouw Ontwerpmissie</h1>
          <p className="text-sm text-slate-600 tabular-nums">
            {completedStepsCount} van {totalStepsCount} stappen afgevinkt ·{' '}
            {unlockedBadgeIds.length} van {BADGES.length} badges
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {BADGES.map((badge) => {
          const unlocked = unlockedBadgeIds.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded-xl border p-3.5 flex items-start gap-3 transition-colors ${
                unlocked
                  ? 'border-emerald-300 bg-emerald-50/50'
                  : 'border-slate-200 bg-white opacity-75'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
                  unlocked
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                {unlocked ? (
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Award className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-500 tabular-nums">
                  Deel {badge.phase} · {unlocked ? 'Verdiend' : 'Nog te doen'}
                </div>
                <h2 className="text-sm font-bold text-slate-900">{badge.title}</h2>
                <p className="text-xs text-slate-600 mt-0.5">{badge.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
