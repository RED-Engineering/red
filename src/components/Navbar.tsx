"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { BrandMark } from "@/components/BrandMark";
import { useI18n } from "@/components/I18nProvider";
import { setLocale } from "@/i18n/actions";
import type { Locale } from "@/i18n/messages";

const linkHrefs = [
  { href: "/work", key: "work", note: "workNote" },
  { href: "/engineering", key: "services", note: "servicesNote" },
  { href: "/about", key: "about", note: "aboutNote" },
  { href: "/#process", key: "process", note: "processNote" },
] as const;

function active(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const onContact = pathname === "/contact";
  const links = linkHrefs.map((item) => ({
    href: item.href,
    label: t.nav[item.key],
    note: t.nav[item.note],
  }));

  function choose(next: Locale) {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b transition-[background-color,border-color] duration-200 ${
          menu || scrolled
            ? "border-paper/10 bg-ink/92 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center gap-4 sm:h-[4.5rem]">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={t.nav.home}>
            <BrandMark priority className="h-8 w-8" />
            <span className="font-mark text-[28px] leading-none font-bold tracking-[-0.02em] text-paper">
              RED
            </span>
          </Link>

          <nav aria-label={locale === "ro" ? "Principal" : "Primary"} className="ml-auto hidden items-center gap-7 lg:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={active(pathname, item.href)}
                className={`link-line py-2 font-display text-sm font-semibold tracking-[0.08em] ${
                  active(pathname, item.href) ? "text-paper" : "text-mist hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-8">
            <div className="mr-1 flex items-center gap-0.5 rounded-full border border-paper/15 px-1 font-mono text-[11px] tracking-[0.14em]" aria-label={locale === "ro" ? "Limbă" : "Language"}>
              {(["ro", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={locale === code}
                  disabled={pending}
                  onClick={() => choose(code)}
                  className={`px-1.5 py-2 uppercase ${
                    locale === code ? "text-paper" : "text-mute hover:text-paper"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            {onContact ? null : (
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full bg-red px-3 font-display text-xs font-bold tracking-[0.07em] text-warm-white transition-colors duration-200 hover:bg-[#ff4141] sm:px-4 sm:text-sm"
              >
                <span className="sm:hidden">{t.nav.startShort}</span>
                <span className="hidden sm:inline">{t.nav.start}</span>
                <span className="ml-2 sm:ml-3" aria-hidden>
                  →
                </span>
              </Link>
            )}
            <Link
              href="/products"
              data-active={active(pathname, "/products")}
              className={`hidden px-3 font-display text-sm font-semibold tracking-[0.08em] sm:inline-flex sm:h-11 sm:items-center ${
                active(pathname, "/products") ? "text-paper" : "text-mist hover:text-paper"
              }`}
            >
              {t.nav.shop}
            </Link>
            <button
              type="button"
              className="inline-flex h-11 items-center px-2 font-display text-sm font-semibold tracking-[0.08em] text-paper lg:hidden"
              aria-expanded={menu}
              aria-controls="site-menu"
              onClick={() => setMenu((open) => !open)}
            >
              {menu ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </div>
      </header>

      {menu ? (
        <div className="fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-ink">
          <nav
            id="site-menu"
            className="shell flex min-h-full flex-col pt-24 pb-12"
            aria-label={locale === "ro" ? "Mobil" : "Mobile"}
          >
            {links.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-baseline gap-4 border-b border-paper/10 py-5"
              >
                <span className="w-8 font-display text-lg font-bold text-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-4xl leading-none tracking-[-0.03em]">
                    {item.label}
                  </span>
                  <span className="mt-2 block text-sm text-mist">{item.note}</span>
                </span>
              </Link>
            ))}
            <Link
              href="/products"
              className="flex items-baseline gap-4 border-b border-paper/10 py-5"
            >
              <span className="w-8 font-display text-lg font-bold text-red">05</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-4xl leading-none tracking-[-0.03em]">
                  {t.nav.shop}
                </span>
                <span className="mt-2 block text-sm text-mist">{t.nav.shopNote}</span>
              </span>
            </Link>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-14 items-center justify-between rounded-full bg-red px-5 font-display text-sm font-bold tracking-[0.08em] text-warm-white"
            >
              {t.nav.start}
              <span aria-hidden>→</span>
            </Link>
          </nav>
        </div>
      ) : null}
    </>
  );
}
