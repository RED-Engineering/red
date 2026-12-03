import type { Metadata } from "next";
import { DrawingSheet } from "@/components/DrawingSheet";
import { RedButton } from "@/components/RedButton";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.about.title, description: t.about.meta };
}

const drawings = ["control", "hinge", "mount"] as const;

export default async function AboutPage() {
  const { locale, t } = await getDict();
  const studyLabel = locale === "ro" ? "STUDIU" : "STUDY";
  const sheets = [
    { drawing: drawings[0], fig: "01", caption: t.work.studies[0].caption, line: t.about.caps[0].caption, tall: true },
    { drawing: drawings[1], fig: "02", caption: t.work.studies[2].caption, line: t.about.caps[1].caption, tall: false },
    { drawing: drawings[2], fig: "03", caption: t.work.studies[1].caption, line: t.about.caps[2].caption, tall: true },
  ];

  return (
    <div className="page-sheet">
      <header className="shell pt-32 md:pt-40">
        <h1 className="section-title max-w-[16ch]">{t.about.h1}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-mist">{t.about.lede}</p>
      </header>

      <section className="shell py-8 md:py-12">
        <ol className="border-t border-paper/10">
          {t.about.notes.map((item) => (
            <li key={item.n} className="grid gap-3 border-b border-paper/10 py-7 md:grid-cols-12 md:gap-8">
              <p className="font-display text-lg font-bold text-red md:col-span-2">{item.n}</p>
              <h2 className="text-3xl tracking-[-0.03em] md:col-span-4">{item.title}</h2>
              <p className="text-[15px] leading-7 text-mist md:col-span-6">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="surface-graphite py-16 md:py-24">
        <div className="shell">
          <h2 className="section-title max-w-[16ch]">{t.about.studiesTitle}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-mist">{t.about.studiesLede}</p>
          <div className="mt-12 grid items-start gap-4 md:grid-cols-12">
            {sheets.map((item, index) => (
              <figure
                key={item.fig}
                className={index === 0 ? "md:col-span-5" : index === 1 ? "md:col-span-3 md:mt-16" : "md:col-span-4 md:mt-8"}
              >
                <DrawingSheet
                  drawing={item.drawing}
                  fig={`${studyLabel} / ${item.fig}`}
                  caption={item.caption}
                  tall={item.tall}
                />
                <figcaption className="mt-3 text-[15px] leading-7 text-mist">{item.line}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <div className="glass-media max-w-2xl rounded-[8px] p-8 md:p-10">
          <h2 className="section-title max-w-[14ch]">{t.about.closeTitle}</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-mist">{t.about.closeLede}</p>
          <div className="mt-8">
            <RedButton href="/contact">{t.hero.primary}</RedButton>
          </div>
        </div>
      </section>
    </div>
  );
}
