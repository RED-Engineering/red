"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import type { RedProduct } from "@/content/types";
import { useI18n } from "./I18nProvider";
import { ProductViewer } from "./ProductViewer";
import { RedButton } from "./RedButton";

export function ProductInfo({ product }: { product: RedProduct }) {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [claimed, setClaimed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const handle = encodeURIComponent(product.handle);
  const download = `/api/free/download?handle=${handle}`;

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/free/status?handle=${handle}`, { signal: controller.signal, cache: "no-store" })
      .then(response => response.json())
      .then(data => { if (data.claimed) setClaimed(true); })
      .catch(() => {});
    return () => controller.abort();
  }, [handle]);

  async function claim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/free/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, handle: product.handle }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(typeof data.error === "string" ? data.error : t.shop.emailFail);
        return;
      }
      setClaimed(true);
      const link = document.createElement("a");
      link.href = download;
      link.download = "";
      link.click();
    } catch {
      setError(t.shop.emailRetry);
    } finally { setBusy(false); }
  }

  return <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
    <div className="lg:col-span-6"><ProductViewer title={product.title} images={product.images}/></div>
    <div className="lg:col-span-5 lg:col-start-8">
      <p className="tech text-red">{t.shop.free} · STEP + GLB</p>
      <h1 className="mt-4 text-5xl leading-none md:text-6xl">{product.title}</h1>
      <p className="mt-5 max-w-md text-lg leading-7 text-mist">{product.short}</p>
      <div className="my-7">
        {claimed ? <div aria-live="polite">
          <p className="mb-3 text-mist">{t.shop.ready}</p>
          <RedButton href={download}>{t.shop.download}</RedButton>
        </div> : <form onSubmit={claim} className="space-y-3">
          <label className="block">
            <span className="font-semibold">{t.shop.email}</span>
            <input required type="email" name="email" autoComplete="email" maxLength={254}
              value={email} onChange={event=>setEmail(event.target.value)} aria-describedby="download-email-use"
              className="mt-2 block h-12 w-full rounded-md border border-paper/35 bg-ink px-4 text-paper focus:border-red" />
          </label>
          <p id="download-email-use" className="text-sm leading-5 text-mist">{t.shop.emailNote}</p>
          <RedButton type="submit" disabled={busy}>{busy ? t.shop.saving : t.shop.getFile}</RedButton>
          {error && <p role="alert" className="text-sm text-red">{error}</p>}
        </form>}
      </div>
      <p className="border-t border-paper/20 pt-5 text-mist">{t.shop.custom}{" "}
        <Link href="/contact" className="text-paper underline decoration-red underline-offset-4">{t.shop.customLink}</Link>
      </p>
    </div>
  </div>;
}
