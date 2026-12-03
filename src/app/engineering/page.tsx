import type { Metadata } from "next";
import Link from "next/link";
import { RedButton } from "@/components/RedButton";
import { ServiceRun } from "@/components/ServiceRun";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.servicesPage.title, description: t.servicesPage.meta };
}

export default async function EngineeringPage() {
  const { t } = await getDict();
  return (
    <div className="page-sheet">
      <header className="shell pt-32 md:pt-40">
        <h1 className="section-title max-w-[16ch]">{t.servicesPage.h1}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-mist">{t.servicesPage.lede}</p>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-mist">
          {t.servicesPage.scope}{" "}
          <Link href="/#engage" className="text-paper underline decoration-red/70 underline-offset-4 hover:text-red">
            {t.servicesPage.scopeLink}
          </Link>
        </p>
      </header>

      <ServiceRun />

      <section className="shell py-12 pb-24 md:py-16">
        <div className="glass-media max-w-2xl rounded-[8px] p-8 md:p-10">
          <h2 className="section-title max-w-[14ch]">{t.servicesPage.closeTitle}</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-mist">{t.servicesPage.closeLede}</p>
          <div className="mt-8">
            <RedButton href="/contact">{t.hero.primary}</RedButton>
          </div>
        </div>
      </section>
    </div>
  );
}
