import type { Metadata } from "next";
import { ChapterArt } from "@/components/ChapterArt";
import { RedButton } from "@/components/RedButton";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.about.title, description: t.about.meta };
}

export default async function AboutPage() {
  const { t } = await getDict();

  return (
    <div className="page-sheet studio-about">
      <header className="shell chapter-heading pt-32 md:pt-40">
        <ChapterArt shape="orbit" />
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

      <section className="shell py-16 md:py-24">
        <RedButton href="/contact">{t.hero.primary}</RedButton>
      </section>
    </div>
  );
}
