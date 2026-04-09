import { Phone } from 'lucide-react';

const TOOLTIP_TEXT = 'Instant interview available';

interface InstantInterviewPillProps {
  className?: string;
}

/** Compact lavender pill with phone icon only; label appears on hover/focus via tooltip. */
export function InstantInterviewPill({ className = '' }: InstantInterviewPillProps) {
  return (
    <span
      tabIndex={0}
      role="img"
      aria-label={TOOLTIP_TEXT}
      className={`group relative inline-flex shrink-0 cursor-default items-center justify-center rounded-full bg-violet-100 p-1.5 text-violet-800 outline-none ring-violet-400 transition-shadow focus-visible:ring-2 ${className}`}
      title={TOOLTIP_TEXT}
    >
      <Phone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
      <span
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {TOOLTIP_TEXT}
        <span
          className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-gray-900"
          aria-hidden
        />
      </span>
    </span>
  );
}
