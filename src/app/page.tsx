import Link from "next/link";
import { CapabilitySystem } from "@/components/CapabilitySystem";
import { CardGlobe } from "@/components/ContourField";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { ProjectGrid } from "@/components/ProjectCard";
import { ProjectRun } from "@/components/ProjectRun";
import { RedButton } from "@/components/RedButton";
import { StoryRail } from "@/components/StoryRail";
import { LineReveal, RiseIn } from "@/components/StoryType";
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
      <StoryRail />

      <section id="bring" className="story-chapter tone-red surface-dark relative scroll-mt-24 overflow-hidden py-20 md:py-28">
        <CardGlobe />
        <div className="shell relative z-10">
            <p className="tech text-red">{t.home.bringIndex}</p>
          <LineReveal as="h2" className="section-title mt-4 max-w-[20ch]" text={t.home.bringTitle} />
          <RiseIn>
            <p className="mt-5 max-w-xl text-lg leading-8 text-mist">{t.home.bringLede}</p>
          </RiseIn>
          <div className="mt-14">
            <CapabilitySystem />
          </div>
        </div>
      </section>

      <ProjectRun />
      <WaysToWork />

      {selected.length > 0 ? (
        <section id="work" className="story-chapter surface-dark py-20 md:py-28">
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

      <section id="shop" className="story-chapter surface-light material-noise py-20 md:py-28">
        <div className="shell">
          <p className="shop-emboss">{t.home.shopWord}</p>
          <LineReveal as="h2" className="section-title mt-4 text-center" text={t.home.shopTitle} />
          <p className="mx-auto mt-5 max-w-lg text-center text-lg leading-8 text-mist">{t.home.shopLede}</p>
          <div className="mt-8 flex justify-center">
            <RedButton href="/products">{t.home.openShop}</RedButton>
          </div>
          {featured ? (
            <div className="mx-auto mt-12 max-w-xl">
              <ProductCard product={featured} />
            </div>
          ) : null}
        </div>
      </section>

      <section id="questions" className="story-chapter surface-dark py-20 pb-28 md:py-28 md:pb-36">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="tech text-red">{t.home.questionsIndex}</p>
            <LineReveal as="h2" className="section-title mt-4" text={t.home.questionsTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      <section id="close" className="story-chapter tone-red surface-dark relative overflow-hidden py-20 md:py-28">
        <CardGlobe />
        <div className="shell relative z-10">
          <div className="glass-media max-w-2xl p-8 md:p-10">
            <p className="tech text-red">{t.home.closeIndex}</p>
            <LineReveal as="h2" className="section-title mt-4 max-w-[14ch]" text={t.home.closeTitle} />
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
