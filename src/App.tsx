import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { BadgesView } from './components/BadgesView';
import { HelpAccordion } from './components/HelpAccordion';
import { PrinterGameView } from './components/PrinterGameView';
import { StepIllustration } from './components/SketchUpIllustrations';
import { StepInteractive } from './components/StepInteractive';
import { ToolsReferenceView } from './components/ToolsReferenceView';
import {
  BADGES,
  FINAL_CHECKLIST_ITEMS,
  LESSON_STEPS,
  RECALL_QUESTIONS,
} from './data/lessonData';

type ViewMode = 'lesson' | 'tools' | 'game' | 'badges';

interface SavedProgress {
  currentStepIndex: number;
  completedSteps: number[];
  recallAnswers: Record<string, string>;
  selectedIdeaId: string | null;
  filenameAnswer: string | null;
  finalChecks: Record<string, boolean>;
}

const STORAGE_KEY = 'sketchup_sleutelhanger_missie_v1';

const INITIAL_PROGRESS: SavedProgress = {
  currentStepIndex: 0,
  completedSteps: [],
  recallAnswers: {},
  selectedIdeaId: null,
  filenameAnswer: null,
  finalChecks: {},
};

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      currentStepIndex:
        typeof parsed.currentStepIndex === 'number' &&
        parsed.currentStepIndex >= 0 &&
        parsed.currentStepIndex < LESSON_STEPS.length
          ? parsed.currentStepIndex
          : 0,
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
      recallAnswers:
        parsed.recallAnswers && typeof parsed.recallAnswers === 'object'
          ? parsed.recallAnswers
          : {},
      selectedIdeaId: typeof parsed.selectedIdeaId === 'string' ? parsed.selectedIdeaId : null,
      filenameAnswer: typeof parsed.filenameAnswer === 'string' ? parsed.filenameAnswer : null,
      finalChecks:
        parsed.finalChecks && typeof parsed.finalChecks === 'object' ? parsed.finalChecks : {},
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [view, setView] = useState<ViewMode>('lesson');
  const [progress, setProgress] = useState<SavedProgress>(loadProgress);
  const [helpOpen, setHelpOpen] = useState(false);
  const [recentBadgeTitle, setRecentBadgeTitle] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const step = LESSON_STEPS[progress.currentStepIndex];
  const isStepCompleted = progress.completedSteps.includes(step.id);

  const unlockedBadgeIds = LESSON_STEPS.filter(
    (s) => s.badgeUnlock && progress.completedSteps.includes(s.id)
  ).map((s) => s.badgeUnlock!.id);

  const progressPercent = Math.round(
    (progress.completedSteps.length / LESSON_STEPS.length) * 100
  );

  const markStepDone = (stepId: number, shouldUnlockNotice = true) => {
    setProgress((prev) => {
      if (prev.completedSteps.includes(stepId)) return prev;
      return {
        ...prev,
        completedSteps: [...prev.completedSteps, stepId],
      };
    });
    if (shouldUnlockNotice) {
      const target = LESSON_STEPS.find((s) => s.id === stepId);
      if (target?.badgeUnlock) {
        setRecentBadgeTitle(target.badgeUnlock.title);
      }
    }
  };

  const toggleCurrentStep = () => {
    if (isStepCompleted) {
      setProgress((prev) => ({
        ...prev,
        completedSteps: prev.completedSteps.filter((id) => id !== step.id),
      }));
      setRecentBadgeTitle(null);
    } else {
      markStepDone(step.id, true);
    }
  };

  const goToStep = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(LESSON_STEPS.length - 1, nextIndex));
    setProgress((prev) => ({ ...prev, currentStepIndex: clamped }));
    setHelpOpen(false);
    setRecentBadgeTitle(null);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRecallAnswer = (questionId: string, optionId: string) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.recallAnswers, [questionId]: optionId };
      const allCorrect = RECALL_QUESTIONS.every((q) => {
        const chosen = q.options.find((o) => o.id === nextAnswers[q.id]);
        return chosen?.isCorrect;
      });
      const nextCompleted =
        allCorrect && !prev.completedSteps.includes(3)
          ? [...prev.completedSteps, 3]
          : prev.completedSteps;

      if (allCorrect && !prev.completedSteps.includes(3)) {
        const badge = LESSON_STEPS.find((s) => s.id === 3)?.badgeUnlock;
        if (badge) setRecentBadgeTitle(badge.title);
      }

      return {
        ...prev,
        recallAnswers: nextAnswers,
        completedSteps: nextCompleted,
      };
    });
  };

  const handleSelectIdea = (ideaId: string) => {
    setProgress((prev) => ({ ...prev, selectedIdeaId: ideaId }));
  };

  const handleSelectFilenameAnswer = (optionId: string) => {
    setProgress((prev) => ({ ...prev, filenameAnswer: optionId }));
  };

  const handleToggleFinalCheck = (itemId: string) => {
    setProgress((prev) => {
      const nextChecks = { ...prev.finalChecks, [itemId]: !prev.finalChecks[itemId] };
      const allChecked = FINAL_CHECKLIST_ITEMS.every((item) => Boolean(nextChecks[item.id]));
      const nextCompleted = allChecked
        ? prev.completedSteps.includes(10)
          ? prev.completedSteps
          : [...prev.completedSteps, 10]
        : prev.completedSteps.filter((id) => id !== 10);

      if (allChecked && !prev.completedSteps.includes(10)) {
        const badge = LESSON_STEPS.find((s) => s.id === 10)?.badgeUnlock;
        if (badge) setRecentBadgeTitle(badge.title);
      }

      return {
        ...prev,
        finalChecks: nextChecks,
        completedSteps: nextCompleted,
      };
    });
  };

  const handleReset = () => {
    setProgress(INITIAL_PROGRESS);
    setHelpOpen(false);
    setRecentBadgeTitle(null);
    setConfirmReset(false);
    setView('lesson');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Clean Top Bar tailored for half-screen */}
        <header className="border-b border-slate-200 bg-white">
          <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('lesson')}
              className="text-sm sm:text-base font-bold tracking-tight text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Sleutelhanger
            </button>

            <nav aria-label="Hoofdnavigatie" className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-medium text-slate-600">
              <button
                type="button"
                onClick={() => setView('lesson')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  view === 'lesson' ? 'text-sky-700 font-semibold underline underline-offset-4' : ''
                }`}
              >
                Opdracht
              </button>
              <button
                type="button"
                onClick={() => setView('tools')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  view === 'tools' ? 'text-sky-700 font-semibold underline underline-offset-4' : ''
                }`}
              >
                Knoppen
              </button>
              <button
                type="button"
                onClick={() => setView('game')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  view === 'game' ? 'text-sky-700 font-semibold underline underline-offset-4' : ''
                }`}
              >
                Printspel
              </button>
              <button
                type="button"
                onClick={() => setView('badges')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors tabular-nums ${
                  view === 'badges' ? 'text-sky-700 font-semibold underline underline-offset-4' : ''
                }`}
              >
                Badges ({unlockedBadgeIds.length}/{BADGES.length})
              </button>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-xl w-full mx-auto px-4 py-5 space-y-4">
          {view === 'tools' && <ToolsReferenceView onBack={() => setView('lesson')} />}

          {view === 'game' && <PrinterGameView onBack={() => setView('lesson')} />}

          {view === 'badges' && (
            <BadgesView
              unlockedBadgeIds={unlockedBadgeIds}
              completedStepsCount={progress.completedSteps.length}
              totalStepsCount={LESSON_STEPS.length}
              onBack={() => setView('lesson')}
            />
          )}

          {view === 'lesson' && (
            <>
              {/* Calm Mission Progress Strip */}
              <section aria-label="Voortgang" className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
                  <span>
                    Stap <strong className="text-slate-900">{step.id}</strong> van{' '}
                    <strong className="text-slate-900">{LESSON_STEPS.length}</strong> ·{' '}
                    {step.phaseTitle}
                  </span>
                  <span>
                    {progress.completedSteps.length}/{LESSON_STEPS.length} klaar
                  </span>
                </div>

                <div
                  className="h-2 w-full rounded-full bg-slate-200 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-sky-600 transition-all duration-200"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Compact step jump strip */}
                <div className="flex items-center gap-1 pt-0.5" aria-label="Stappenoverzicht">
                  {LESSON_STEPS.map((item, idx) => {
                    const done = progress.completedSteps.includes(item.id);
                    const current = idx === progress.currentStepIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goToStep(idx)}
                        aria-label={`Ga naar stap ${item.id}: ${item.title}`}
                        aria-current={current ? 'step' : undefined}
                        className={`flex-1 h-7 rounded-md text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
                          current
                            ? 'bg-sky-600 text-white'
                            : done
                            ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                            : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
                        }`}
                      >
                        {item.id}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Calm Badge Unlock Banner */}
              {recentBadgeTitle && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Award className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <p className="text-sm font-semibold text-emerald-950">
                      Goed bezig! Badge verdiend: {recentBadgeTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView('badges')}
                    className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    Bekijk
                  </button>
                </div>
              )}

              {/* Active Step Card (one small task at a time) */}
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
              >
                {/* Header of the step */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      Deel {step.phase} · {step.phaseTitle}
                    </span>
                    {isStepCompleted && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Afgevinkt</span>
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl font-bold text-slate-900 leading-snug text-balance">
                    {step.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {step.shortGoal}
                  </p>
                </div>

                {/* Dobbelsteen prior knowledge link */}
                {step.diceCallback && (
                  <div className="rounded-lg border border-sky-200/80 bg-sky-50/60 px-3.5 py-2.5 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="text-xs sm:text-sm font-medium text-sky-950 leading-relaxed">
                      {step.diceCallback}
                    </p>
                  </div>
                )}

                {/* Visual illustration */}
                <StepIllustration type={step.illustration} />

                {/* Short action instructions */}
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Wat ga je doen?
                  </h2>
                  <ol className="space-y-2 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                    {step.instructions.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Optional sturdy / teacher check reminder */}
                {step.warningNote && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 flex items-start gap-2.5">
                    <AlertTriangle
                      className="w-4 h-4 text-amber-700 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-xs sm:text-sm font-medium text-amber-950 leading-relaxed">
                      {step.warningNote}
                    </p>
                  </div>
                )}

                {/* Step-specific interactive block */}
                <StepInteractive
                  step={step}
                  recallAnswers={progress.recallAnswers}
                  onSelectRecallAnswer={handleSelectRecallAnswer}
                  selectedIdeaId={progress.selectedIdeaId}
                  onSelectIdea={handleSelectIdea}
                  filenameAnswer={progress.filenameAnswer}
                  onSelectFilenameAnswer={handleSelectFilenameAnswer}
                  finalChecks={progress.finalChecks}
                  onToggleFinalCheck={handleToggleFinalCheck}
                />

                {/* Self-check button for standard / design / save steps */}
                {step.kind !== 'final_checklist' && (
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isStepCompleted}
                    onClick={toggleCurrentStep}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left transition-colors flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      isStepCompleted
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                        : 'border-slate-300 bg-slate-50 text-slate-900 hover:border-sky-500 hover:bg-sky-50/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isStepCompleted
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-400'
                      }`}
                    >
                      {isStepCompleted && (
                        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5">
                          <path
                            d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    <span className="text-sm font-semibold">{step.checkLabel}</span>
                  </button>
                )}

                {/* Expandable Hulp nodig? */}
                <HelpAccordion
                  isOpen={helpOpen}
                  onToggle={() => setHelpOpen((prev) => !prev)}
                  title={step.helpTitle}
                  tips={step.helpTips}
                />
              </motion.article>

              {/* Clear Vorige / Volgende navigation */}
              <nav aria-label="Stapnavigatie" className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => goToStep(progress.currentStepIndex - 1)}
                  disabled={progress.currentStepIndex === 0}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Vorige</span>
                </button>

                {progress.currentStepIndex < LESSON_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(progress.currentStepIndex + 1)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-600 text-sm font-semibold text-white hover:bg-sky-700 inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <span>Volgende</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setView('game')}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-600 text-sm font-semibold text-white hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                    >
                      Speel Printspel
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('badges')}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700 inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>Badges</span>
                    </button>
                  </div>
                )}
              </nav>
            </>
          )}
        </main>

        {/* Quiet footer with local-only notice & reset for shared school laptops */}
        <footer className="border-t border-slate-200 bg-white mt-6">
          <div className="max-w-xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Je tekent en bewaart in SketchUp 2026 (geen account nodig).</span>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Opnieuw beginnen</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-slate-700 font-medium">Vinkjes wissen?</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-2 py-1 rounded bg-rose-600 text-white font-semibold hover:bg-rose-700"
                >
                  Ja
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                >
                  Nee
                </button>
              </div>
            )}
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
