"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/components/I18nProvider";
import { fill } from "@/i18n/messages";
import type { RedProduct } from "@/content/types";

function matches(product: RedProduct, query: string) {
  const haystack = [
    product.title,
    product.short,
    product.description,
    product.productCode,
    product.category,
    product.material,
    product.process,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function ShopCatalog({ products }: { products: RedProduct[] }) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = useMemo(
    () => (needle ? products.filter((product) => matches(product, needle)) : products),
    [needle, products],
  );

  return (
    <>
      <div className="shop-heading">
        <h1 className="display">{t.shop.title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-mist">{t.shop.lede}</p>
        <label className="shop-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><circle cx="10" cy="10" r="6.5" /><path d="m15 15 6 6" /></svg>
          <span className="sr-only">{t.shop.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.shop.placeholder}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 w-full bg-transparent py-3.5 text-base text-paper outline-none placeholder:text-mist"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="mt-16 text-lg leading-8 text-mist">
          {products.length === 0 ? (
            t.shop.empty
          ) : (
            <>
              {fill(t.shop.none, { query: query.trim() })}{" "}
              <button
                type="button"
                className="text-paper underline decoration-red underline-offset-4"
                onClick={() => setQuery("")}
              >
                {t.shop.clear}
              </button>
            </>
          )}
        </p>
      ) : (
        <div className="shop-wall mt-16 pb-16">
          {visible.map((product) => (
            <ProductCard key={product.handle} product={product} layout="brick" />
          ))}
        </div>
      )}
    </>
  );
}
