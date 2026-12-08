"use client";

import Image, { type ImageProps } from "next/image";
import { useRef, useState } from "react";
import { StudioIcon } from "./StudioIcon";
import { portfolio, type archiveProjects } from "@/content/work-portfolio";
import type { Locale } from "@/i18n/messages";
import styles from "@/app/work/portfolio.module.css";

type Props = Pick<ImageProps, "alt" | "sizes" | "src" | "width" | "height"> & {
  caption: string;
  locale: Locale;
  frameModel?: boolean;
  drawing?: "model" | "connection" | "forming-sequence" | "profile-tool" | "backgauge" | "backgauge-detail" | (typeof archiveProjects)[number]["id"];
  description?: string;
};

export function WorkImage({ caption, locale, frameModel, drawing, description, alt, ...image }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const tone = frameModel ? styles.frameModel : undefined;

  return (
    <>
      <button
        className={styles.enlarge}
        data-cad-motion={drawing}
        type="button"
        aria-label={`${portfolio.enlarge[locale]} · ${caption}`}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <Image {...image} alt={alt} className={tone} />
        {drawing && <i className={styles.cadLayers} aria-hidden="true">
          {drawing === "profile-tool" && <i className={styles.pressLayers}>
            <i className={styles.die} />
            <i className={styles.punch} />
          </i>}
          <i className={styles.inkSheet}>
            <i className={styles.cadInk} style={{ backgroundImage: `url(/work/motion/${drawing}-ink.webp)` }}/>
          </i>
          <i className={styles.scanLine} />
        </i>}
        <span aria-hidden><StudioIcon name="expand" size={17}/></span>
      </button>
      <dialog
        ref={dialog}
        className={styles.imageDialog}
        aria-label={caption}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.dialogPanel}>
          <header>
            <p>{caption}</p>
            <button type="button" onClick={() => dialog.current?.close()}>
              {portfolio.close[locale]} <StudioIcon name="close" size={15}/>
            </button>
          </header>
          {open && <Image {...image} alt={alt} className={tone} sizes="95vw" loading="eager" />}
          {description && <p className={styles.dialogNote}>{description}</p>}
        </div>
      </dialog>
    </>
  );
}
