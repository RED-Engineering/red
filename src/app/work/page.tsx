import type { Metadata } from "next";
import Link from "next/link";
import { DrawingSheet } from "@/components/DrawingSheet";
import { ProjectGrid } from "@/components/ProjectCard";
import { RedButton } from "@/components/RedButton";
import { projects } from "@/content/projects";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.work.title, description: t.work.meta };
}

const drawings = ["control", "mount", "hinge"] as const;

export default async function WorkPage() {
  const { locale, t } = await getDict();
  const study = locale === "ro" ? "STUDIU" : "STUDY";
  const studies = drawings.map((drawing, index) => ({
    drawing,
    caption: t.work.studies[index].caption,
    line: t.work.studies[index].line,
  }));

  return (
    <div className="page-sheet relative min-h-[80vh] overflow-x-hidden">
      <div className="shell relative pt-32 pb-28">
        <p className="tech text-red">{t.work.kicker}</p>
        <h1 className="section-title mt-4 max-w-[16ch]">{t.work.h1}</h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-mist">{t.work.lede}</p>

        {projects.length === 0 ? (
          <div className="mt-14 max-w-xl border-t border-paper/10 pt-8">
            <p className="font-display text-4xl tracking-[-0.04em] md:text-5xl">{t.work.emptyTitle}</p>
            <p className="mt-4 max-w-sm text-lg leading-8 text-mist">{t.work.emptyLede}</p>
            <div className="mt-8">
              <RedButton href="/contact">{t.hero.primary}</RedButton>
            </div>
          </div>
        ) : (
          <div className="mt-16">
            <ProjectGrid projects={projects} />
          </div>
        )}

        <section className="mt-20">
          <h2 className="section-title max-w-[14ch]">{t.work.kindTitle}</h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-mist">{t.work.kindLede}</p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {studies.map((item) => (
              <figure key={item.caption}>
                <DrawingSheet drawing={item.drawing} fig={study} caption={item.caption} />
                <figcaption className="mt-4 text-[15px] leading-7 text-mist">{item.line}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 max-w-xl text-[15px] leading-7 text-mist">
            {t.work.shop}{" "}
            <Link href="/products" className="text-paper underline decoration-red/70 underline-offset-4 hover:text-red">
              {t.work.shopLink}
            </Link>
            {t.work.shopTail}
          </p>
        </section>
      </div>
    </div>
  );
}
