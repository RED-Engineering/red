import { getFreeProduct, rackHandle } from "@/content/free-products";
import { getLocale } from "@/i18n/server";

export async function getProduct(handle: string) {
  return getFreeProduct(handle, await getLocale());
}

export async function getFeaturedProduct() {
  return getProduct(rackHandle);
}

export async function getProducts() {
  const product = await getFeaturedProduct();
  return product ? [product] : [];
}
