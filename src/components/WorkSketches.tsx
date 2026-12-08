"use client";

import { useState } from "react";
import { TechnicalDrawing } from "@/components/TechnicalDrawing";
import { useI18n } from "@/components/I18nProvider";
import { portfolio } from "@/content/work-portfolio";
import styles from "@/app/work/portfolio.module.css";

const drawings = ["control", "mount", "hinge"] as const;

export function WorkSketches() {
  const { locale, t } = useI18n();
  const [detail, setDetail] = useState(false);

  return (
    <>
      <div className={styles.drawingControls} role="group" aria-label={portfolio.drawingView[locale]}>
        <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>{portfolio.assembled[locale]}</button>
        <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>{portfolio.detail[locale]}</button>
      </div>
      <div className={styles.sketchGrid}>
        {drawings.map((drawing, index) => (
          <figure key={drawing}>
            <div className={styles.sketchMedia}>
              <TechnicalDrawing id={drawing} explode={detail} light />
            </div>
            <figcaption>
              <h3>{t.work.drawingNames[index]}</h3>
              <p>{t.work.studies[index].line}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
