import { WaveSculpture } from "@/components/WaveSculpture";
import { RedButton } from "@/components/RedButton";
import { LineReveal, RiseIn } from "@/components/StoryType";
import { getDict } from "@/i18n/server";

export async function Hero() {
  const { t } = await getDict();
  return (
    <section id="intro" className="story-chapter hero-cover">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="signal-bars" aria-hidden><i /><i /><i /><i /><i /></span>{t.hero.kicker}</p>
          <LineReveal
            as="h1"
            immediate
            className="cover-title"
            text={`${t.hero.l1}\n${t.hero.l2}`}
          />
          <RiseIn index={1}>
            <p className="hero-lede">{t.hero.lede}</p>
            <div className="hero-actions">
              <RedButton href="/contact">{t.hero.primary}</RedButton>
              <RedButton href="/work" variant="ghost">
                {t.hero.secondary}
              </RedButton>
            </div>
          </RiseIn>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="wave-orbit" />
          <div className="hero-object"><WaveSculpture /></div>
        </div>
      </div>

      <div className="process-band">
        <div className="shell process-index">
          {t.processes.map((process) => (
            <div
              key={process.n}
              className="process-entry"
            >
              <span className="font-display text-sm font-semibold tracking-[0.08em] text-paper">{process.title}</span>
            </div>
          ))}
        </div>
        <p className="shell py-4 text-[13px] leading-6 text-mist">
          {t.hero.note}
        </p>
      </div>
    </section>
  );
}
