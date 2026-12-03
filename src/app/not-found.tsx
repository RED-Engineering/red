import { BrandMark } from "@/components/BrandMark";
import { RedButton } from "@/components/RedButton";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const { t } = await getDict();
  return (
    <div className="page-sheet">
    <div className="shell flex min-h-[70vh] items-center py-32">
      <div className="glass-media relative max-w-3xl overflow-hidden rounded-[8px] p-8 md:p-12">
        <div className="pointer-events-none absolute -right-6 -bottom-10 opacity-[0.14]">
          <BrandMark className="h-48 w-48 md:h-64 md:w-64" />
        </div>
        <p className="tech text-red">404</p>
        <h1 className="section-title relative mt-4 max-w-[14ch]">{t.notFound.title}</h1>
        <p className="relative mt-5 max-w-md text-lg leading-8 text-mist">{t.notFound.lede}</p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <RedButton href="/">{t.notFound.home}</RedButton>
          <RedButton href="/contact" variant="ghost">
            {t.hero.primary}
          </RedButton>
        </div>
      </div>
    </div>
    </div>
  );
}
