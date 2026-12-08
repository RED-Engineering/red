"use client";

import Link from "next/link";
import { useState } from "react";
import { MediaFrame } from "@/components/MediaFrame";
import { useI18n } from "@/components/I18nProvider";
import { formatPrice } from "@/lib/format";
import { hasFreeFile } from "@/lib/product-options";
import type { RedProduct } from "@/content/types";

export function ProductCard({
  product,
  layout = "stack",
}: {
  product: RedProduct;
  layout?: "stack" | "brick";
}) {
  const { locale, t } = useI18n();
  const freeFile = hasFreeFile(product.options);
  const priced = product.options.filter((o) => o.price > 0);
  const display = priced.find((o) => o.fulfillment === "PHYSICAL") ?? priced[0];
  const from =
    priced.length > 1 &&
    Math.min(...priced.map((o) => o.price)) !== Math.max(...priced.map((o) => o.price));
  const price =
    freeFile && !display
      ? t.shop.free
      : !product.available || !display
        ? "—"
        : `${from || freeFile ? t.shop.from : ""}${formatPrice(
            from ? Math.min(...priced.map((o) => o.price)) : display.price,
            product.currencyCode,
            locale,
          )}`;
  const brick = layout === "brick";
  const [flipped, setFlipped] = useState(false);

  if (!brick) {
    return (
      <article className="trading-card is-deck">
        <div className="flip-scene">
          <div className={`flip-inner${flipped ? " is-flipped" : ""}`}>
            <div
              role="button"
              tabIndex={flipped ? -1 : 0}
              aria-hidden={flipped}
              className="flip-face flip-front"
              aria-label={t.shop.flip}
              onClick={() => setFlipped(true)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setFlipped(true);
              }}
            >
              <MediaFrame
                tight
                src={product.image?.url}
                alt={product.image?.alt || product.title}
                className="rounded-[28px]"
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
              />
              <span className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-xl tracking-[-0.03em]">{product.title}</span>
                <span className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-mist">{price}</span>
              </span>
              <span className="tech mt-3 inline-block text-red">{t.shop.flip}</span>
            </div>
            <div className="flip-face flip-back" aria-hidden={!flipped} inert={!flipped}>
              <p className="font-display text-5xl leading-none tracking-[-0.04em]">{price}</p>
              <h3 className="mt-4 text-3xl leading-none tracking-[-0.03em]">{product.title}</h3>
              {product.short && product.short.trim() !== product.title.trim() ? <p className="mt-3 max-w-sm text-[15px] leading-6">{product.short}</p> : null}
              <p className="mt-4 font-mono text-[11px] tracking-[0.12em]">
                {[product.material, product.process].filter(Boolean).join(" · ")}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href={`/products/${product.handle}`}
                  className="inline-flex h-11 items-center rounded-full bg-ink px-5 font-display text-sm font-bold tracking-[0.08em] text-paper"
                >
                  {t.shop.open}
                </Link>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  className="inline-flex h-11 items-center rounded-full border border-ink/20 px-5 font-display text-sm font-bold tracking-[0.08em]"
                >
                  {t.shop.flipBack}
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="trading-card">
      <Link href={`/products/${product.handle}`} className="group block">
        <div
          className="frame relative overflow-hidden transition-transform duration-200 group-hover:-translate-y-1.5"
        >
          <MediaFrame
            tight
            src={product.image?.url}
            alt={product.image?.alt || product.title}
            className={brick ? "rounded-[inherit]" : "rounded-[8px]"}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          />
          {brick ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent px-4 pt-16 pb-4">
              <h3 className="text-xl tracking-[-0.03em]">{product.title}</h3>
              <p className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-mist">{price}</p>
            </div>
          ) : null}
        </div>
        {brick ? null : (
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="text-xl tracking-[-0.03em]">{product.title}</h3>
            <p className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-mist">{price}</p>
          </div>
        )}
      </Link>
    </article>
  );
}
