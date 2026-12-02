"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { FAQ } from "@/types";

/** Accordion of questions; each header is a button controlling its answer region. */
export function FaqAccordion({
  items,
  defaultOpen = false,
}: {
  items: FAQ[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ? (items[0]?.id ?? null) : null);
  const base = useId();

  return (
    <ul className="divide-y divide-gold/25 overflow-hidden rounded-card bg-white shadow-soft">
      {items.map((faq) => {
        const expanded = open === faq.id;
        const buttonId = `${base}-${faq.id}-q`;
        const panelId = `${base}-${faq.id}-a`;
        return (
          <li key={faq.id}>
            <h3 className="text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading font-semibold text-forest hover:bg-pale/60"
              >
                {faq.question}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "h-5 w-5 shrink-0 text-gold-ink transition-transform duration-200",
                    expanded && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
              className="animate-fade-in px-5 pb-5 text-sm leading-relaxed text-ink/90"
            >
              {faq.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
