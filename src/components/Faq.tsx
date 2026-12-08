"use client";

import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);

  return (
    <div>
      {t.faq.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="border-b border-paper/10">
            <button
              type="button"
              className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left"
              aria-expanded={expanded}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              <span className="font-display text-lg font-semibold tracking-[0.03em] md:text-xl">
                <span aria-hidden="true" className="mr-4 text-red">{String(index + 1).padStart(2, "0")}</span>
                {item.q}
              </span>
              <span className="font-display text-2xl text-red" aria-hidden>
                {expanded ? "−" : "+"}
              </span>
            </button>
            <div
              id={`faq-answer-${index}`}
              aria-hidden={!expanded}
              className={`grid motion-reduce:transition-none transition-[grid-template-rows] duration-300 ${
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-5 text-[15px] leading-7 text-mist">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
