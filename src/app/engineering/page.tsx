import type { Metadata } from "next";
import { RedButton } from "@/components/RedButton";
import { ServiceRun } from "@/components/ServiceRun";
import { ChapterArt } from "@/components/ChapterArt";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.servicesPage.title, description: t.servicesPage.meta };
}

export default async function EngineeringPage() {
  const { t } = await getDict();
  return (
    <div className="page-sheet studio-services">
      <header className="shell chapter-heading pt-32 md:pt-40">
        <ChapterArt shape="fold" />
        <h1 className="section-title max-w-[16ch]">{t.servicesPage.h1}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-mist">{t.servicesPage.lede}</p>
      </header>

      <ServiceRun />

      <section className="shell py-12 pb-24 md:py-16">
        <RedButton href="/contact">{t.hero.primary}</RedButton>
      </section>
    </div>
  );
}
