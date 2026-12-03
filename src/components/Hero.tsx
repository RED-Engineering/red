import { CardGlobe } from "@/components/ContourField";
import { HeroAssembly } from "@/components/HeroAssembly";
import { RedButton } from "@/components/RedButton";
import { LineReveal, RiseIn } from "@/components/StoryType";
import { getDict } from "@/i18n/server";

export async function Hero() {
  const { t } = await getDict();
  return (
    <section id="intro" className="story-chapter surface-dark relative overflow-hidden">
      <CardGlobe side="left" />

      <div className="shell relative z-10 grid items-end gap-6 pt-28 pb-8 lg:min-h-[100svh] lg:grid-cols-12 lg:pt-32 lg:pb-10">
        <div className="lg:col-span-5 lg:pb-4">
          <p className="tech mb-6 text-red">{t.hero.kicker}</p>
          <LineReveal
            as="h1"
            immediate
            className="display"
            text={`${t.hero.l1}\n${t.hero.l2}\n${t.hero.l3}`}
          />
          <RiseIn index={1}>
            <p className="mt-6 max-w-md text-lg leading-8 text-mist">{t.hero.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RedButton href="/contact">{t.hero.primary}</RedButton>
              <RedButton href="/engineering" variant="ghost">
                {t.hero.secondary}
              </RedButton>
            </div>
            <p className="tech mt-8">{t.hero.cue}</p>
          </RiseIn>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full lg:col-span-7 lg:mx-0 lg:aspect-auto lg:h-[min(72vh,760px)]">
          <HeroAssembly />
        </div>
      </div>

      <div className="relative z-10 border-t border-paper/10">
        <div className="shell grid grid-cols-2 lg:grid-cols-4">
          {t.processes.map((process) => (
            <div
              key={process.n}
              className="flex min-h-24 flex-col justify-center gap-1 border-r border-b border-paper/10 px-4 py-4 max-lg:[&:nth-child(2n)]:border-r-0 max-lg:[&:nth-child(n+7)]:border-b-0 lg:min-h-[5.75rem] lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(n+5)]:border-b-0"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg font-bold text-red">{process.n}</span>
                <span className="font-display text-sm font-semibold tracking-[0.08em] text-paper">
                  {process.title}
                </span>
              </div>
              <p className="text-[13px] leading-5 text-mist">{process.line}</p>
            </div>
          ))}
        </div>
        <p className="shell max-w-3xl py-4 text-[13px] leading-6 text-mute">
          {t.hero.note}
        </p>
      </div>
    </section>
  );
}
