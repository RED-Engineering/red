"use client";

import { ProductCard } from "./ProductCard";
import { useI18n } from "./I18nProvider";
import type { RedProduct } from "@/content/types";

export function ShopCatalog({ products }: { products: RedProduct[] }) {
  const { t } = useI18n();
  return <>
    <header className="shop-heading">
      <h1 className="display">{t.shop.title}</h1>
      <p className="mt-5 max-w-lg text-lg leading-7 text-mist">{t.shop.lede}</p>
    </header>
    <div className="mt-8 grid max-w-4xl gap-5">
      {products.map(product=><ProductCard key={product.handle} product={product}/>)}
      {!products.length && <p>{t.shop.empty}</p>}
    </div>
  </>;
}
