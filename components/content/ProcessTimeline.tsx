import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import type { TimelineStep } from "@/types";

/** Numbered steps: vertical on mobile, a connected row on large screens. */
export function ProcessTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:gap-4">
      <span
        aria-hidden
        className="absolute top-0 bottom-0 left-6 w-px bg-gold/40 lg:top-6 lg:right-[8%] lg:bottom-auto lg:left-[8%] lg:h-px lg:w-auto"
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative">
          <Reveal
            delay={i * 0.08}
            className="flex gap-4 lg:flex-col lg:items-center lg:text-center"
          >
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-btn text-white shadow-soft">
              <DynamicIcon name={step.icon} className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-forest text-[0.65rem] font-bold">
                {i + 1}
              </span>
            </span>
            <span>
              <h3 className="text-base sm:text-lg">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.description}</p>
            </span>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
