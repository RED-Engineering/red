"use client";

import Link from "next/link";
import type { RedProduct } from "@/content/types";
import { useI18n } from "./I18nProvider";
import { MediaFrame } from "./MediaFrame";
import { StudioIcon } from "./StudioIcon";

export function ProductCard({ product }: { product: RedProduct }) {
  const { t } = useI18n();
  return <Link href={`/products/${product.handle}`} className="cad-product-card">
    <MediaFrame src={product.image?.url} alt={product.image?.alt ?? product.title} contain
      sizes="(max-width: 700px) 90vw, 36vw"/>
    <div>
      <p className="tech">{t.shop.free} · STEP + GLB</p>
      <h3>{product.title}</h3>
      <p>{product.short}</p>
      <span>{t.shop.open} <StudioIcon name="arrow" size={17}/></span>
    </div>
  </Link>;
}
