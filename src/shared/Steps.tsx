import { cn } from "@/lib/utils";

export type StepItem = {
  title: string;
  body: string;
};

export type StepsProps = {
  items: StepItem[];
  /** Accessible name for the list, e.g. the section heading's id. */
  labelledBy?: string;
  className?: string;
};

/**
 * Numbered steps: a vertical list on small screens, a row joined by one rule from `lg`.
 * Text inherits the surrounding colour, so it works on any ground; the markers use the brand ladder (brand-lighter on dark, brand on light).
 * Kit candidate: no app dependencies beyond `cn` and the YCB tokens.
 */
export function Steps({ items, labelledBy, className }: StepsProps) {
  return (
    <ol
      aria-labelledby={labelledBy}
      className={cn("grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6", className)}
    >
      {items.map((item, i) => (
        <li key={item.title} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 lg:block">
          {i < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-5 top-11 bottom-[-2rem] w-px bg-current/20 lg:left-12 lg:right-[-1.5rem] lg:top-5 lg:bottom-auto lg:h-px lg:w-auto"
            />
          )}
          <span
            aria-hidden="true"
            className="relative flex size-10 items-center justify-center rounded-full bg-brand-lighter light:bg-brand font-mono text-sm tabular-nums text-brand-fg"
          >
            {i + 1}
          </span>
          <div className="lg:mt-5">
            <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em]">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-secondary">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
