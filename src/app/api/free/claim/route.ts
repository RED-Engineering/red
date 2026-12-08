import { access } from "node:fs/promises";
import { NextResponse } from "next/server";
import { getFreeProduct } from "@/content/free-products";
import { getDict } from "@/i18n/server";
import { isDatabaseConfigured, recordFreeDownload } from "@/lib/db";
import { collectDownloadEmail } from "@/lib/intake-mail";
import { claimCookieName, FREE_CLAIM_MAX_AGE, issueClaim, packagePath } from "@/lib/free-download";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  const email = typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
  const product = getFreeProduct(data?.handle);
  const { t } = await getDict();
  if (!product || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: t.api.validEmail }, { status: 400 });
  }
  const token = issueClaim(product.handle);
  if (!token || (!isDatabaseConfigured() && !process.env.RESEND_API_KEY) || !product.downloadPath) {
    return NextResponse.json({ ok: false, error: t.api.freeOff }, { status: 503 });
  }
  try {
    await access(packagePath(product.downloadPath));
  } catch {
    return NextResponse.json({ ok: false, error: t.api.freeOff }, { status: 503 });
  }
  try {
    if (isDatabaseConfigured()) await recordFreeDownload(email, product.handle);
    else await collectDownloadEmail(email, product.handle);
  } catch {
    return NextResponse.json({ ok: false, error: t.api.emailSaved }, { status: 503 });
  }
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(claimCookieName(product.handle), token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: FREE_CLAIM_MAX_AGE, path: "/",
  });
  return response;
}
