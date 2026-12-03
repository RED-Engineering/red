import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { SocialLinks } from "@/components/SocialLinks";
import { getDict } from "@/i18n/server";
import { site } from "@/lib/site";

export async function Footer() {
  const { t } = await getDict();
  const index = [
    { href: "/work", label: t.nav.work },
    { href: "/products", label: t.nav.shop },
    { href: "/engineering", label: t.nav.services },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];
  const legal = [
    { href: "/legal/privacy", label: t.footer.privacy },
    { href: "/legal/terms", label: t.footer.terms },
    { href: "/legal/shipping", label: t.footer.shipping },
    { href: "/legal/returns", label: t.footer.returns },
  ];
  return (
    <footer className="relative z-10 mt-auto border-t border-paper/10 bg-ink/90">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <div className="flex items-center gap-5">
            <BrandMark className="h-20 w-20" />
            <p className="h-20 font-mark text-[80px] font-bold leading-none tracking-[-0.02em] text-paper">RED</p>
          </div>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block font-display text-xl font-semibold text-paper hover:text-red"
            >
              {site.email}
            </a>
          ) : (
            <Link
              href="/contact"
              className="mt-8 inline-block font-display text-xl font-semibold text-paper hover:text-red"
            >
              {t.footer.start}
            </Link>
          )}
          <p className="mt-3 max-w-sm text-sm leading-6 text-mist">{t.footer.blurb}</p>
          <SocialLinks className="mt-8" />
        </div>

        <div className="md:col-span-3">
          <p className="tech mb-4">{t.footer.index}</p>
          <ul className="space-y-2">
            {index.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="tech mb-4">{t.footer.legal}</p>
          <ul className="space-y-2">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="shell flex flex-col gap-3 py-5 font-mono text-[9px] tracking-[0.14em] text-mute md:flex-row md:items-center md:justify-between">
          <p>© 2026 RED</p>
          <p>{t.footer.line}</p>
        </div>
      </div>
    </footer>
  );
}
