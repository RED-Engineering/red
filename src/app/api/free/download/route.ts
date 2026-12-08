import { readFile } from "node:fs/promises";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getFreeProduct } from "@/content/free-products";
import { getDict } from "@/i18n/server";
import { claimCookieName, hasClaim, packagePath } from "@/lib/free-download";

export async function GET(request: Request) {
  const product = getFreeProduct(new URL(request.url).searchParams.get("handle") ?? "");
  const { t } = await getDict();
  if (!product?.downloadPath) return NextResponse.json({ error: t.api.freeOff }, { status: 404 });
  const jar = await cookies();
  if (!hasClaim(product.handle, jar.get(claimCookieName(product.handle))?.value)) {
    return NextResponse.json({ error: t.api.validEmail }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const bytes = await readFile(packagePath(product.downloadPath));
    return new Response(new Uint8Array(bytes), { headers: {
      "Content-Type": "application/zip", "Content-Disposition": `attachment; filename="${product.downloadName}"`,
      "Cache-Control": "private, no-store", "Content-Length": String(bytes.length),
    } });
  } catch {
    return NextResponse.json({ error: t.api.freeOff }, { status: 503 });
  }
}
