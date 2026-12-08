import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";
import { getDict } from "@/i18n/server";
import { getProducts } from "@/lib/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.shop.metaTitle, description: t.shop.meta };
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="page-sheet studio-shop relative min-h-[80vh] overflow-x-hidden">
      <div className="shell relative pt-32 pb-28">
        <ShopCatalog products={products} />
      </div>
    </div>
  );
}
