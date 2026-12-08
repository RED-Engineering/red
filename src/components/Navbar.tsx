"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { StudioIcon } from "@/components/StudioIcon";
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
    const desktop = window.matchMedia("(min-width: 40rem), (hover: hover) and (pointer: fine)");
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
    <header className="studio-nav fixed inset-x-0 top-0 z-40">
      <div className="studio-bar">
        <Link href="/" className="nav-brand" aria-label={t.nav.home}>
          <BrandMark priority className="h-8 w-8" />
          <span className="font-mark">RED</span>
        </Link>
        <nav className="nav-main" aria-label={t.nav.menu}>
          {sections.map(({ href, key }) => (
            <Link key={href} href={href} aria-current={current(href)} className="nav-link">
              <StudioIcon name={key} size={17} />{t.nav[key]}
            </Link>
          ))}
          <Link href="/products" aria-current={current("/products")} className="nav-shop">
            <StudioIcon name="shop" size={18}/>{t.nav.shop}
          </Link>
        </nav>
        <div className="nav-actions">
          <div className="nav-desktop-language">{languages}</div>
          <Link href="/contact" className="nav-project" aria-current={current("/contact")}>
            {t.nav.start}<span><StudioIcon name="arrow" size={16}/></span>
          </Link>
          <button type="button" className="menu-toggle" aria-label={t.nav.menu}
            aria-expanded={open} aria-haspopup="dialog" aria-controls="site-menu"
            onClick={() => { panel.current?.showModal(); setOpen(true); }}>
            <StudioIcon name="menu" size={23}/>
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
              <StudioIcon name="close" />
            </button>
          </div>
          <nav aria-label={t.nav.menu}>
            {menuSections.map(({ href, key }) => (
              <Link key={href} href={href} aria-current={current(href)} onClick={() => panel.current?.close()}>
                <span className="menu-glyph"><StudioIcon name={key} /></span>
                {t.nav[key]}
                <StudioIcon name="arrow" size={17} />
              </Link>
            ))}
          </nav>
          {languages}
        </div>
      </dialog>
    </header>
  );
}
