import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.legal.privacyTitle };
}

export default async function PrivacyPage() {
  const { t } = await getDict();
  return <LegalPage title={t.legal.privacyTitle} body={t.legal.privacy} />;
}
