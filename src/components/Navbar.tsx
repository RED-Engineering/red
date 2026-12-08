"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { BrandMark } from "@/components/BrandMark";
import { useI18n } from "@/components/I18nProvider";
import { setLocale } from "@/i18n/actions";
import type { Locale } from "@/i18n/messages";

const sections = [
  { href: "/work", key: "work" },
  { href: "/engineering", key: "services" },
  { href: "/#process", key: "process" },
  { href: "/about", key: "about" },
] as const;

const menuSections = [...sections, { href: "/products", key: "shop" }, { href: "/contact", key: "contact" }] as const;

export function Navbar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function choose(next: Locale) {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  }

  function current(href: string) {
    return pathname === href || pathname.startsWith(href + "/") ? "page" : undefined;
  }

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) panel.current?.close(); };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const languages = (
    <div className="nav-languages" role="group" aria-label={locale === "ro" ? "Limbă" : "Language"}>
      {(["ro", "en"] as const).map((code) => (
        <button key={code} type="button" lang={code} aria-label={code === "ro" ? "Română" : "English"}
          aria-pressed={locale === code} disabled={pending} onClick={() => choose(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header className="studio-nav fixed inset-x-0 top-0 z-40 border-b">
      <div className="shell flex h-16 items-center gap-3 sm:h-[4.5rem]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={t.nav.home}>
          <BrandMark priority className="h-8 w-8" />
          <span className="font-mark text-[28px] leading-none font-bold tracking-tight">RED</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label={t.nav.menu}>
          {sections.map(({ href, key }) => (
            <Link key={href} href={href} aria-current={current(href)} className="nav-link">{t.nav[key]}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-5">
          <div className="hidden lg:block">{languages}</div>
          {pathname !== "/contact" && <Link href="/contact" className="nav-project">{t.nav.start}</Link>}
          <Link href="/products" aria-current={current("/products")} className="nav-link hidden lg:inline-flex">{t.nav.shop}</Link>
          <button type="button" className="menu-toggle lg:hidden" aria-label={t.nav.menu}
            aria-expanded={open} aria-haspopup="dialog" aria-controls="site-menu"
            onClick={() => { panel.current?.showModal(); setOpen(true); }}>
            <svg width="23" height="19" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M2 3h20M2 10h20M2 17h20" />
            </svg>
          </button>
        </div>
      </div>
      <dialog ref={panel} id="site-menu" className="menu-panel" aria-labelledby="menu-title"
        onClose={() => setOpen(false)} onKeyDown={(event) => event.stopPropagation()}
        onClick={(event) => { if (event.target === panel.current) panel.current.close(); }}>
        <div className="menu-inner">
          <div className="menu-top">
            <h2 id="menu-title">{t.nav.menu}</h2>
            <button type="button" className="menu-toggle" onClick={() => panel.current?.close()} aria-label={t.nav.close}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="m3 3 14 14m0-14L3 17" />
              </svg>
            </button>
          </div>
          <nav aria-label={t.nav.menu}>
            {menuSections.map(({ href, key }) => (
              <Link key={href} href={href} aria-current={current(href)} onClick={() => panel.current?.close()}>
                {t.nav[key]}
              </Link>
            ))}
          </nav>
          {languages}
        </div>
      </dialog>
    </header>
  );
}
