import { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import {
  DESIGN_IDEAS,
  FILENAME_QUIZ,
  FINAL_CHECKLIST_ITEMS,
  RECALL_QUESTIONS,
  SHAPE_GUIDES,
  TOP_DESIGN_GUIDES,
  type LessonStep,
  type QuizQuestion,
  type ShapeGuide,
  type TopDesignGuide,
} from '../data/lessonData';
import { ShapeGuideIllustration, TopDesignIllustration } from './SketchUpIllustrations';

interface StepInteractiveProps {
  step: LessonStep;
  recallAnswers: Record<string, string>;
  onSelectRecallAnswer: (questionId: string, optionId: string) => void;
  selectedIdeaId: string | null;
  onSelectIdea: (ideaId: string) => void;
  filenameAnswer: string | null;
  onSelectFilenameAnswer: (optionId: string) => void;
  finalChecks: Record<string, boolean>;
  onToggleFinalCheck: (itemId: string) => void;
}

function QuizBlock({
  question,
  selectedOptionId,
  onSelect,
}: {
  question: QuizQuestion;
  selectedOptionId: string | undefined | null;
  onSelect: (optionId: string) => void;
}) {
  const chosen = question.options.find((opt) => opt.id === selectedOptionId);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
      <p className="text-sm font-semibold text-slate-900">{question.prompt}</p>
      <div className="grid grid-cols-1 gap-2">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          let styleClass =
            'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
          if (isSelected && option.isCorrect) {
            styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
          } else if (isSelected && !option.isCorrect) {
            styleClass = 'border-amber-400 bg-amber-50 text-amber-950';
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`w-full min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${styleClass}`}
            >
              <span>{option.label}</span>
              {isSelected && option.isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              )}
              {isSelected && !option.isCorrect && (
                <RotateCcw className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {chosen && (
        <p
          role="status"
          className={`text-xs font-medium leading-relaxed ${
            chosen.isCorrect ? 'text-emerald-800' : 'text-amber-900'
          }`}
        >
          {chosen.feedback}
        </p>
      )}
    </div>
  );
}

export function StepInteractive({
  step,
  recallAnswers,
  onSelectRecallAnswer,
  selectedIdeaId,
  onSelectIdea,
  filenameAnswer,
  onSelectFilenameAnswer,
  finalChecks,
  onToggleFinalCheck,
}: StepInteractiveProps) {
  const [activeShapeId, setActiveShapeId] = useState<ShapeGuide['id']>('rechthoek');
  const [activeTopGuideId, setActiveTopGuideId] = useState<TopDesignGuide['id']>('letters');

  if (step.kind === 'recall_quiz') {
    return (
      <div className="space-y-3">
        {RECALL_QUESTIONS.map((q) => (
          <QuizBlock
            key={q.id}
            question={q}
            selectedOptionId={recallAnswers[q.id]}
            onSelect={(optId) => onSelectRecallAnswer(q.id, optId)}
          />
        ))}
      </div>
    );
  }

  if (step.kind === 'design_ideas') {
    const activeShape = SHAPE_GUIDES.find((g) => g.id === activeShapeId) ?? SHAPE_GUIDES[0];

    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600">
            1. Kies een idee (of verzin iets helemaal eigens):
          </p>
          <div className="grid grid-cols-1 gap-2">
            {DESIGN_IDEAS.map((idea) => {
              const active = selectedIdeaId === idea.id;
              return (
                <button
                  key={idea.id}
                  type="button"
                  onClick={() => onSelectIdea(idea.id)}
                  className={`w-full rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'border-sky-600 bg-sky-50/70'
                      : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{idea.title}</span>
                    {active && (
                      <span className="text-xs font-semibold text-sky-700 shrink-0">Gekozen</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{idea.example}</p>
                  {active && (
                    <p className="text-xs font-medium text-sky-800 mt-1.5">Tip: {idea.tip}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive shape-drawing guide */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-900">
              2. Hoe teken je jouw basisvorm in SketchUp?
            </p>
            <p className="text-xs text-slate-600">
              Klik op een vorm om te zien welke knoppen je gebruikt:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist" aria-label="Vorm kiezen">
            {SHAPE_GUIDES.map((guide) => {
              const selected = guide.id === activeShapeId;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveShapeId(guide.id)}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
                    selected
                      ? 'bg-sky-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {guide.label}
                </button>
              );
            })}
          </div>

          <ShapeGuideIllustration shapeId={activeShape.id} />

          <div className="space-y-1.5">
            <p className="text-xs font-mono font-semibold text-sky-800">
              Knop: {activeShape.toolLabel}
            </p>
            <ol className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
              {activeShape.steps.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-bold text-sky-700 tabular-nums">{i + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs text-slate-600 pt-1">{activeShape.tip}</p>
          </div>
        </div>
      </div>
    );
  }

  if (step.kind === 'top_design_guides') {
    const activeGuide =
      TOP_DESIGN_GUIDES.find((g) => g.id === activeTopGuideId) ?? TOP_DESIGN_GUIDES[0];

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
        <p className="text-xs font-bold text-slate-900">
          Kies wat je op je sleutelhanger wilt zetten:
        </p>

        <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Ontwerp bovenop kiezen">
          {TOP_DESIGN_GUIDES.map((guide) => {
            const selected = guide.id === activeTopGuideId;
            return (
              <button
                key={guide.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTopGuideId(guide.id)}
                className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
                  selected
                    ? 'bg-sky-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
                }`}
              >
                {guide.label}
              </button>
            );
          })}
        </div>

        <TopDesignIllustration guideId={activeGuide.id} />

        <div className="space-y-1.5">
          <p className="text-xs font-mono font-semibold text-sky-800">
            Knop: {activeGuide.toolLabel}
          </p>
          <ol className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
            {activeGuide.steps.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-bold text-sky-700 tabular-nums">{i + 1}.</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  if (step.kind === 'filename_quiz') {
    return (
      <div className="space-y-2.5">
        <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-sm text-slate-800">
          <span className="font-semibold">Patroon:</span>{' '}
          <code className="font-mono text-sky-900 font-semibold">sleutelhanger_naam_kleur</code>
          <span className="block text-xs text-slate-600 mt-0.5">
            Voorbeeld: <code className="font-mono font-semibold">sleutelhanger_sam_blauw.skp</code>
          </span>
        </div>
        <QuizBlock
          question={FILENAME_QUIZ}
          selectedOptionId={filenameAnswer}
          onSelect={onSelectFilenameAnswer}
        />
      </div>
    );
  }

  if (step.kind === 'final_checklist') {
    const checkedCount = FINAL_CHECKLIST_ITEMS.filter((item) => finalChecks[item.id]).length;
    const allChecked = checkedCount === FINAL_CHECKLIST_ITEMS.length;

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
          <span>Eindcontrole</span>
          <span>
            {checkedCount} / {FINAL_CHECKLIST_ITEMS.length} afgevinkt
          </span>
        </div>

        <div className="space-y-2">
          {FINAL_CHECKLIST_ITEMS.map((item) => {
            const checked = Boolean(finalChecks[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleFinalCheck(item.id)}
                className={`w-full min-h-[48px] rounded-lg border p-3 text-left transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  checked
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:border-sky-400'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    checked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {checked && (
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
                <span className="min-w-0">
                  <span
                    className={`block text-sm font-semibold ${
                      checked ? 'text-emerald-950' : 'text-slate-900'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="block text-xs text-slate-600 mt-0.5">{item.hint}</span>
                </span>
              </button>
            );
          })}
        </div>

        {allChecked && (
          <div
            role="status"
            className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-center space-y-1"
          >
            <p className="text-base font-bold text-emerald-900">Missie geslaagd!</p>
            <p className="text-sm text-emerald-800">
              Alle 5 controles kloppen. Jouw sleutelhanger is klaar voor de 3D-printer!
            </p>
          </div>
        )}
      </div>
    );
  }

  return null;
}
