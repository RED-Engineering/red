import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/i18n/locale-cookie";
import { dictionaries, isLocale, type Locale, type Messages } from "@/i18n/messages";

export async function getLocale(): Promise<Locale> {
  const jar = await cookies();
  const value = jar.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : "ro";
}

export async function getDict(): Promise<{ locale: Locale; t: Messages }> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
