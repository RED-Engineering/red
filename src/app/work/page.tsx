import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectGrid } from "@/components/ProjectCard";
import { RackViewer } from "@/components/RackViewer";
import { WorkArchive } from "@/components/WorkArchive";
import { WorkContents } from "@/components/WorkContents";
import { ChapterRoad, IntroRoad } from "@/components/WorkRoad";
import { StudioIcon } from "@/components/StudioIcon";
import { WorkImage } from "@/components/WorkImage";
import { WorkSketches } from "@/components/WorkSketches";
import { projects } from "@/content/projects";
import { journeyStops, portfolio as copy } from "@/content/work-portfolio";
import type { Locale } from "@/i18n/messages";
import { getDict, getLocale } from "@/i18n/server";
import { getProduct } from "@/lib/catalog";
import styles from "./portfolio.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: copy.title[locale],
    description: copy.intro[locale],
    alternates: { canonical: "/work" },
  };
}

async function RackProductLink({ locale }: { locale: Locale }) {
  const rack = await getProduct("digital-product");
  if (rack?.shopifyProductId !== "gid://shopify/Product/12326350160136") return null;
  if (!rack.options.some((option) => option.available && option.fulfillment === "DIGITAL")) return null;

  return (
    <Link className={styles.productLink} href={`/products/${rack.handle}`}>
      {copy.rackProduct[locale]} <StudioIcon name="arrow" size={18}/>
    </Link>
  );
}

export default async function WorkPage() {
  const { locale, t } = await getDict();
  return (
    <div className={styles.portfolio}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.overline}>{copy.title[locale]}</p>
          <h1>{copy.headline[0][locale]}<br /><em>{copy.headline[1][locale]}</em></h1>
          <p className={styles.intro}>{copy.intro[locale]}</p>
          <a className={styles.heroLink} href="#steel-hall">
            {copy.hallLink[locale]} <StudioIcon name="down" size={17}/>
          </a>
        </div>
        <figure className={styles.cover}>
          <Image
            src="/work/steel-hall/frame.webp"
            alt={copy.frameAlt[locale]}
            fill
            preload
            sizes="(max-width: 720px) 100vw, 60vw"
          />
          <figcaption>{copy.frameCaption[locale]}</figcaption>
        </figure>
        <IntroRoad />
      </header>

      <WorkContents locale={locale} />

      <section id="steel-hall" className={`${styles.chapter} ${styles.hall}`} aria-labelledby="hall-title">
        <ChapterRoad icon={journeyStops[0].icon} />
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.stage}>{journeyStops[0].stage[locale]}</p>
            <h2 id="hall-title">{copy.hallTitle[locale]}</h2></div>
            <p>{copy.hallLead[locale]}</p>
          </div>
          <div className={styles.hallGallery}>
            <figure className={styles.hallPhoto}>
              <WorkImage
                locale={locale} caption={copy.claddingTitle[locale]} alt={copy.claddingCaption[locale]}
                src="/work/steel-hall/cladding.webp" width={1600} height={1204} sizes="(max-width: 720px) 92vw, 61vw"
              />
              <figcaption>{copy.claddingTitle[locale]}</figcaption>
            </figure>
            <div data-road-dock="" className={styles.hallDrawings}>
              <figure>
                <WorkImage
                  frameModel locale={locale} caption={copy.modelTitle[locale]} alt={copy.modelCaption[locale]}
                  drawing="model" src="/work/steel-hall/model.webp" width={1250} height={797} sizes="(max-width: 720px) 46vw, 27vw"
                />
                <figcaption>{copy.modelTitle[locale]}</figcaption>
              </figure>
              <figure>
                <WorkImage
                  locale={locale} caption={copy.jointTitle[locale]} alt={copy.jointCaption[locale]}
                  drawing="connection" src="/work/steel-hall/connection.webp" width={1422} height={587} sizes="(max-width: 720px) 46vw, 27vw"
                />
                <figcaption>{copy.jointTitle[locale]}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="tool-rack" className={`${styles.chapter} ${styles.rack}`} aria-labelledby="rack-title">
        <ChapterRoad icon={journeyStops[1].icon} />
        <div className={`${styles.inner} ${styles.rackLayout}`}>
          <div className={styles.rackHeading}>
            <p className={styles.stage}>{journeyStops[1].stage[locale]}</p>
            <h2 id="rack-title">{copy.rackTitle[locale]}</h2>
          </div>
          <div data-road-dock="" className={styles.rackStage}><RackViewer /></div>
          <div className={styles.rackNote}>
            <p>{copy.rackLead[locale]}</p>
            <Suspense fallback={null}><RackProductLink locale={locale} /></Suspense>
            <figure>
              <Image src="/work/tool-rack/shelf-detail.webp" alt={copy.rackDetailAlt[locale]} width={531} height={624} sizes="150px" />
              <figcaption>{copy.rackDetail[locale]}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="custom-tooling" className={`${styles.chapter} ${styles.tooling}`} aria-labelledby="tooling-title">
        <ChapterRoad icon={journeyStops[2].icon} />
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.stage}>{journeyStops[2].stage[locale]}</p>
              <h2 id="tooling-title">{copy.toolingTitle[locale]}</h2></div>
            <p>{copy.toolingLead[locale]}</p>
          </div>
          <div data-road-dock="" className={styles.toolingGallery}>
            <figure>
              <WorkImage locale={locale} caption={copy.formingTitle[locale]} alt={copy.formingAlt[locale]}
                drawing="forming-sequence" src="/work/press-tooling/forming-sequence.webp" width={823} height={799} sizes="(max-width: 720px) 90vw, 55vw" />
              <figcaption>{copy.formingTitle[locale]}</figcaption>
            </figure>
            <figure>
              <WorkImage locale={locale} caption={copy.profileTitle[locale]} alt={copy.profileAlt[locale]}
                drawing="profile-tool" src="/work/press-tooling/profile-tool.webp" width={293} height={783} sizes="(max-width: 720px) 60vw, 28vw" />
              <figcaption>{copy.profileTitle[locale]}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="backgauges" className={`${styles.chapter} ${styles.gauges}`} aria-labelledby="gauge-title">
        <ChapterRoad icon={journeyStops[3].icon} />
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.stage}>{journeyStops[3].stage[locale]}</p>
              <h2 id="gauge-title">{copy.gaugeTitle[locale]}</h2></div>
            <p>{copy.gaugeLead[locale]}</p>
          </div>
          <div data-road-dock="" className={styles.gaugeGallery}>
            <figure>
              <WorkImage locale={locale} caption={copy.gaugeWide[locale]} alt={copy.gaugeWideAlt[locale]}
                drawing="backgauge" src="/work/studies/backgauge.webp" width={1165} height={731} sizes="(max-width: 720px) 89vw, 55vw" />
              <figcaption>{copy.gaugeWide[locale]}</figcaption>
            </figure>
            <figure>
              <WorkImage locale={locale} caption={copy.gaugeDetail[locale]} alt={copy.gaugeDetailAlt[locale]}
                drawing="backgauge-detail" src="/work/studies/backgauge-detail.webp" width={620} height={509} sizes="(max-width: 720px) 62vw, 30vw" />
              <figcaption>{copy.gaugeDetail[locale]}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="cad-archive" data-road-end="" className={styles.archive} aria-labelledby="archive-title">
        <ChapterRoad icon="archive" />
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <h2 id="archive-title">{copy.archiveTitle[locale]}</h2>
            <p>{copy.archiveIntro[locale]}</p>
          </div>
          <WorkArchive locale={locale} />
          <details id="design-examples" className={styles.sketches}>
            <summary>{copy.sketchesTitle[locale]}<span aria-hidden="true">+</span></summary>
            <p>{copy.sketchesIntro[locale]}</p>
            <WorkSketches />
          </details>
        </div>
      </section>

      {projects.length > 0 && (
        <section className={styles.otherWork}>
          <div className={styles.inner}>
            <h2>{t.home.workTitle}</h2>
            <ProjectGrid projects={projects} />
          </div>
        </section>
      )}

      <section className={styles.contact}>
        <div className={styles.inner}>
          <div>
            <h2>{copy.contactTitle[locale]}</h2>
            <p>{copy.contactIntro[locale]}</p>
          </div>
          <Link href="/contact">{copy.contactLink[locale]} <StudioIcon name="arrow" size={18}/></Link>
        </div>
      </section>
    </div>
  );
}
