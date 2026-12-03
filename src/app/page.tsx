import Link from "next/link";
import { CapabilitySystem } from "@/components/CapabilitySystem";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { ProjectGrid } from "@/components/ProjectCard";
import { ProjectRun } from "@/components/ProjectRun";
import { RedButton } from "@/components/RedButton";
import { WaysToWork } from "@/components/WaysToWork";
import { projects } from "@/content/projects";
import { getDict } from "@/i18n/server";
import { getFeaturedProduct } from "@/lib/catalog";

export default async function HomePage() {
  const { t } = await getDict();
  const featured = await getFeaturedProduct();
  const selected = projects.slice(0, 2);

  return (
    <>
      <Hero />

      <section id="work-types" className="surface-dark scroll-mt-24 border-t border-paper/10 py-20 md:py-28">
        <div className="shell">
            <p className="tech text-red">{t.home.bringIndex}</p>
          <h2 className="section-title mt-4 max-w-[20ch]">{t.home.bringTitle}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-mist">{t.home.bringLede}</p>
          <div className="mt-14">
            <CapabilitySystem />
          </div>
        </div>
      </section>

      <ProjectRun />
      <WaysToWork />

      {selected.length > 0 ? (
        <section className="surface-dark border-t border-paper/10 py-20 md:py-28">
          <div className="shell">
            <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
              <p className="tech text-red lg:col-span-2">04</p>
              <h2 className="section-title lg:col-span-6">{t.home.workTitle}</h2>
              <Link
                href="/work"
                className="link-line py-2 font-display text-sm font-bold tracking-[0.08em] text-red lg:col-span-4 lg:justify-self-end"
              >
                {t.home.viewAll}
              </Link>
            </div>
            <ProjectGrid projects={selected} />
          </div>
        </section>
      ) : null}

      {featured ? (
        <section className="surface-light material-noise border-t border-ink/10 py-20 md:py-28">
          <div className="shell">
            <p className="shop-emboss">{t.home.shopWord}</p>
            <h2 className="section-title mt-4 text-center">{t.home.shopTitle}</h2>
            <p className="mx-auto mt-5 max-w-lg text-center text-lg leading-8 text-mist">{t.home.shopLede}</p>
            <div className="mt-8 flex justify-center">
              <RedButton href="/products">{t.home.openShop}</RedButton>
            </div>
            <div className="mx-auto mt-12 max-w-xl">
              <ProductCard product={featured} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="surface-dark border-t border-paper/10 py-20 md:py-28">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="tech text-red">{t.home.questionsIndex}</p>
            <h2 className="section-title mt-4">{t.home.questionsTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-paper/10 bg-ink py-20 md:py-28">
        <div className="shell">
          <div className="glass-media max-w-2xl rounded-[8px] p-8 md:p-10">
            <p className="tech text-red">{t.home.closeIndex}</p>
            <h2 className="section-title mt-4 max-w-[14ch]">{t.home.closeTitle}</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-mist">{t.home.closeLede}</p>
            <div className="mt-8">
              <RedButton href="/contact">{t.hero.primary}</RedButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
