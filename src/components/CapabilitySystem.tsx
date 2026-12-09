"use client";

import { motion } from "motion/react";
import { useMotionPreference } from "./useMotionPreference";
import { useState } from "react";
import { DrawingSheet } from "@/components/DrawingSheet";
import { useI18n } from "@/components/I18nProvider";
import type { DrawingId } from "@/content/types";

const drawings: DrawingId[] = ["mount", "control", "hinge", "fixture", "mount"];

export function CapabilitySystem() {
  const { locale, t } = useI18n();
  const reduce = useMotionPreference();
  const [active, setActive] = useState(0);
  const capabilities = t.bring.map((item, index) => ({ ...item, drawing: drawings[index] }));
  const selected = capabilities[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="border-t border-paper/10">
          {capabilities.map((capability, index) => (
            <button
              key={capability.n}
              type="button"
              aria-pressed={active === index}
              className={`group grid w-full grid-cols-[46px_1fr_auto] items-start gap-3 border-b border-paper/10 py-5 text-left transition-colors ${
                active === index ? "text-paper" : "text-mute hover:text-paper"
              }`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span className="pt-1 font-display text-xl font-bold text-red">{capability.n}</span>
              <span>
                <span className="block font-display text-xl font-semibold tracking-[0.025em] md:text-2xl">
                  {capability.title}
                </span>
              </span>
              <span
                aria-hidden
                className={`h-2 w-2 rounded-full bg-red transition-[opacity,transform] ${
                  active === index ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <motion.div
          key={selected.n}
          initial={reduce ? false : { opacity: 0, y: 22, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
        >
          <DrawingSheet
            drawing={selected.drawing}
            fig={locale === "ro" ? "Studiu" : "Study"}
            caption={selected.caption}
            tall
          />
          <p className="mt-6 max-w-lg text-lg leading-8 text-mist">{selected.description}</p>
        </motion.div>
      </div>
    </div>
  );
}
