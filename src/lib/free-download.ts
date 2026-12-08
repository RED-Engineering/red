import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import path from "node:path";

export const FREE_CLAIM_MAX_AGE = 60 * 60 * 6;

export function claimCookieName(handle: string) {
  return `red_free_${handle.replace(/[^a-z0-9_-]/gi, "")}`;
}

export function packagePath(relative: string) {
  const root = path.resolve("private/free");
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) throw new Error("Invalid download path");
  return file;
}

function signature(handle: string, expires: string) {
  const secret = process.env.FREE_DOWNLOAD_SECRET || process.env.RESEND_API_KEY || process.env.DATABASE_URL;
  if (!secret) return null;
  return createHmac("sha256", secret).update(`red-download-v1\n${handle}\n${expires}`).digest("base64url");
}

export function issueClaim(handle: string) {
  const expires = String(Math.floor(Date.now()/1000) + FREE_CLAIM_MAX_AGE);
  const mac = signature(handle, expires);
  return mac ? `${expires}.${mac}` : null;
}

export function hasClaim(handle: string, token?: string) {
  if (!token || !/^\d{10}\.[\w-]{43}$/.test(token)) return false;
  const [expires, mac] = token.split(".");
  if (Number(expires) <= Date.now()/1000) return false;
  const expected = signature(handle, expires);
  return expected !== null && timingSafeEqual(Buffer.from(mac), Buffer.from(expected));
}
