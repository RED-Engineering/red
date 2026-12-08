"use client";

import { useRef } from "react";
import { TechnicalDrawing } from "@/components/TechnicalDrawing";
import type { DrawingId } from "@/content/types";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useActiveStep } from "@/components/useActiveStep";
import { useI18n } from "@/components/I18nProvider";

type ServiceId = "01" | "02" | "03" | "04" | "05" | "06";

const ease = [0.45, 0.05, 0.2, 1] as const;
const serviceDrawings: Record<ServiceId, DrawingId> = {
  "01": "fixture", "02": "control", "03": "hinge", "04": "mount", "05": "mount", "06": "control",
};

function CornerMarks() {
  const corner = "pointer-events-none absolute h-3.5 w-3.5";
  return (
    <>
      <span className={`${corner} top-3.5 left-3.5 border-t border-l border-red/80`} />
      <span className={`${corner} top-3.5 right-3.5 border-t border-r border-paper/25`} />
      <span className={`${corner} bottom-3.5 left-3.5 border-b border-l border-paper/25`} />
      <span className={`${corner} right-3.5 bottom-3.5 border-r border-b border-paper/25`} />
    </>
  );
}

export function ServiceRun() {
  const { t } = useI18n();
  const services = t.services;
  const reduce = useReducedMotion() === true;
  const listRef = useRef<HTMLOListElement>(null);
  const stepsRef = useRef<(HTMLLIElement | null)[]>([]);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 70%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 46, damping: 20, mass: 0.9 });
  const driver = reduce ? scrollYProgress : smooth;
  const scaleY = useTransform(driver, [0, 1], [0, 1]);

  const active = useActiveStep(driver, services.length);

  const focusStep = (index: number) => {
    stepsRef.current[index]?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section id="services" className="surface-dark scroll-mt-24 py-8 md:py-14">
      <div className="shell lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="run-round max-w-[10ch] text-[2.8rem] leading-[1.02] md:text-6xl">{t.servicesPage.what}</h2>
            <div className="mt-7 flex max-w-xs gap-1.5" aria-hidden>
              {services.map((step, index) => (
                <span
                  key={step.n}
                  className={`h-px flex-1 transition-colors duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                    index <= active ? "bg-red" : "bg-paper/15"
                  }`}
                />
              ))}
            </div>
            <ol className="mt-8 hidden lg:block">
              {services.map((step, index) => {
                const on = active === index;
                return (
                  <li key={step.n}>
                    <button
                      type="button"
                      className="relative flex w-full items-baseline gap-4 py-2.5 text-left"
                      aria-current={on ? "step" : undefined}
                      onClick={() => focusStep(index)}
                    >
                      {on && !reduce ? (
                        <motion.span
                          layoutId="service-active"
                          className="absolute top-1/2 -left-4 h-5 w-px -translate-y-1/2 bg-red"
                          transition={{ duration: 0.95, ease }}
                        />
                      ) : null}
                      {on && reduce ? (
                        <span className="absolute top-1/2 -left-4 h-5 w-px -translate-y-1/2 bg-red" />
                      ) : null}
                      <span
                        className={`w-8 run-round text-base transition-colors duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                          on ? "text-red" : "text-mute"
                        }`}
                      >
                        {step.n}
                      </span>
                      <span
                        className={`run-round text-2xl transition-colors duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                          on ? "text-paper" : "text-mute"
                        }`}
                      >
                        {step.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-12 lg:col-span-8 lg:mt-2">
          <ol ref={listRef} className="relative">
            <div className="absolute top-8 bottom-8 left-[10px] w-px bg-paper/10" aria-hidden>
              <motion.div className="h-full w-full origin-top bg-red" style={{ scaleY: reduce ? 1 : scaleY }} />
            </div>

            {services.map((step, index) => {
              const on = active === index;
              return (
                <li
                  key={step.n}
                  ref={(node) => {
                    stepsRef.current[index] = node;
                  }}
                  className="relative grid grid-cols-[22px_1fr] gap-4 pb-8 last:pb-0 md:gap-6 md:pb-12"
                >
                  <div className="relative z-10 flex justify-center pt-8">
                    <span
                      className={`block rounded-full border-2 transition-[width,height,background-color,border-color,box-shadow] duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                        on
                          ? "h-3.5 w-3.5 border-red bg-red shadow-[0_0_0_7px_rgba(255,49,49,0.14)]"
                          : "h-2.5 w-2.5 border-paper/25 bg-ink"
                      }`}
                    />
                  </div>

                  <motion.article
                    className={`relative overflow-hidden rounded-[2px] px-5 py-6 transition-colors duration-300 md:px-7 md:py-7 ${
                      on ? "bg-paper/[0.045]" : "bg-transparent"
                    }`}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      aria-hidden
                      className={`pointer-events-none transition-opacity duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <CornerMarks />
                    </div>
                    <div className="relative flex items-start justify-between gap-6">
                      <div className="max-w-lg">
                        <h3 className={`run-round text-[2.4rem] leading-none md:text-5xl ${on ? "text-paper" : "text-paper/80"}`}>
                          {step.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-7 text-mist">{step.line}</p>
                      </div>
                      <span
                        className={`run-round shrink-0 text-5xl leading-none transition-colors duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] md:text-6xl ${
                          on ? "text-red" : "text-paper/20"
                        }`}
                      >
                        {step.n}
                      </span>
                    </div>
                    <div
                      className={`grid-bg relative mt-6 overflow-hidden rounded-[8px] border border-paper/10 transition-opacity duration-1000 ease-[cubic-bezier(0.45,0.05,0.2,1)] ${
                        on ? "opacity-100" : "opacity-85"
                      }`}
                    >
                      <TechnicalDrawing id={serviceDrawings[step.n as ServiceId]} explode={["03", "05", "06"].includes(step.n)} className="service-plate" />
                    </div>
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-px bg-red transition-[width] duration-[1200ms] ease-[cubic-bezier(0.45,0.05,0.2,1)]"
                      style={{ width: on ? "100%" : "0%", transitionDelay: on ? "220ms" : "0ms" }}
                    />
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
