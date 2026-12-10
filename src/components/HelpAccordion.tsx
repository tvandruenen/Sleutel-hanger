import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface HelpAccordionProps {
  isOpen: boolean;
  onToggle: () => void;
  title: string;
  tips: string[];
}

export function HelpAccordion({ isOpen, onToggle, title, tips }: HelpAccordionProps) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/60">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-3 text-left text-sm font-semibold text-amber-900 hover:bg-amber-100/50 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      >
        <span className="inline-flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          <span>Hulp nodig?</span>
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-3.5 pt-1 border-t border-amber-200/70 space-y-2">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-amber-700 font-bold select-none" aria-hidden="true">
                  •
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
