import Link from "next/link";
import Image from "next/image";
import { CapabilitySystem } from "@/components/CapabilitySystem";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { ProjectGrid } from "@/components/ProjectCard";
import { ProjectRun } from "@/components/ProjectRun";
import { RedButton } from "@/components/RedButton";
import { StoryRail } from "@/components/StoryRail";
import { LineReveal } from "@/components/StoryType";
import { WaysToWork } from "@/components/WaysToWork";
import { projects } from "@/content/projects";
import { getDict } from "@/i18n/server";
import { getFeaturedProduct } from "@/lib/catalog";

export default async function HomePage() {
  const { t } = await getDict();
  const featured = await getFeaturedProduct();


  return (
    <>
      <Hero />
      <StoryRail />
      <section id="work" className="story-chapter home-work">
        <div className="shell">
          <div className="home-work-heading">
            <h2 className="section-title">{t.home.workTitle}</h2>
            <Link href="/work" className="work-index-link">{t.hero.secondary} <span aria-hidden>↗</span></Link>
          </div>
          <div className="work-features">
            <Link href="/work#steel-hall" className="feature-hall">
              <Image src="/work/steel-hall/frame.webp" alt={t.home.hallAlt} width={1600} height={1200} sizes="(max-width: 700px) 96vw, 58vw" />
              <div><h3>{t.home.hall}</h3><span aria-hidden>↗</span></div>
            </Link>
            <Link href="/work#tool-rack" className="feature-rack">
              <Image src="/work/tool-rack/assembled.webp" alt={t.hero.assembly} width={1170} height={900} sizes="(max-width: 700px) 90vw, 34vw" />
              <div><h3>{t.home.rack}</h3><span aria-hidden>↗</span></div>
            </Link>
          </div>
          {projects.length > 0 && <ProjectGrid projects={projects.slice(0, 2)} />}
        </div>
      </section>

      <section id="bring" className="story-chapter tone-red surface-dark relative scroll-mt-24 overflow-hidden py-20 md:py-28">
        <div className="shell relative z-10">
          <LineReveal as="h2" className="section-title mt-4 max-w-[20ch]" text={t.home.bringTitle} />
          <div className="mt-14">
            <CapabilitySystem />
          </div>
        </div>
      </section>

      <ProjectRun />
      <WaysToWork />

      <section id="shop" className="story-chapter surface-light material-noise py-20 md:py-28">
        <div className="shell">
          <LineReveal as="h2" className="shop-emboss" text={t.home.shopTitle} />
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
            <LineReveal as="h2" className="section-title mt-4" text={t.home.questionsTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      <section id="close" className="story-chapter tone-red surface-dark relative overflow-hidden py-20 md:py-28">
        <div className="shell relative z-10">
          <div className="glass-media max-w-2xl p-8 md:p-10">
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
