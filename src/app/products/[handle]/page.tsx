import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductInfo } from "@/components/ProductInfo";
import { getDict } from "@/i18n/server";
import { rackHandle } from "@/content/free-products";
import { getProduct } from "@/lib/catalog";

type Props = { params: Promise<{ handle: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ handle: rackHandle }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const { t } = await getDict();
  const product = await getProduct(handle);
  if (!product) return { title: t.shop.metaTitle };
  return {
    title: product.title,
    description: product.short,
    alternates: { canonical: `/products/${product.handle}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const { t } = await getDict();
  const product = await getProduct(handle);
  if (!product) notFound();
  return (
    <div className="page-sheet studio-product">
      <div className="shell pt-28 pb-12 md:pt-36 md:pb-16">
        <ProductInfo product={product} />
      </div>

      <section className="shell border-t border-paper/20 py-7">
        <h2 className="text-3xl">{t.shop.included}</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-mist">
          {product.included.map(item=><li key={item}>{item}</li>)}
        </ul>
        <Link href="/work#tool-rack" className="link-line mt-5 inline-block text-paper">{t.shop.made}</Link>
      </section>
      <div className="shell py-8">
        <Link href="/products" className="tech link-line inline-block py-2 hover:text-red">
          {t.shop.back}
        </Link>
      </div>
    </div>
  );
}
