import { RedButton } from "@/components/RedButton";
import { LineReveal, RiseIn } from "@/components/StoryType";
import { getDict } from "@/i18n/server";

export async function WaysToWork() {
  const { t } = await getDict();
  return (
    <section id="engage" className="story-chapter surface-graphite scroll-mt-24 py-20 md:py-28">
      <div className="shell lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="tech mb-4 text-red">{t.home.hireIndex}</p>
          <LineReveal as="h2" className="section-title max-w-[12ch]" text={t.home.hireTitle} />
          <p className="mt-5 max-w-sm text-lg leading-8 text-mist">{t.home.hireLede}</p>
          <div className="mt-8">
            <RedButton href="/contact">{t.hero.primary}</RedButton>
          </div>
        </div>
        <ol className="mt-12 border-t border-paper/15 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {t.ways.map((way, index) => (
            <li key={way.n} className="border-b border-paper/15 py-6 md:py-7">
              <RiseIn index={index}>
              <div className="grid grid-cols-[2.5rem_1fr] gap-4 md:grid-cols-[4rem_1fr] md:gap-6">
                <span className="font-display text-3xl leading-none text-red md:text-4xl">{way.n}</span>
                <div>
                  <h3 className="text-3xl leading-none tracking-[-0.03em] md:text-4xl">{way.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-7 text-mist">{way.line}</p>
                </div>
              </div>
              </RiseIn>
            </li>
          ))}
          <li className="py-6">
            <p className="max-w-xl text-[15px] leading-7 text-paper">{t.waysNote}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
