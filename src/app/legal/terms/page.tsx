import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.legal.termsTitle };
}

export default async function TermsPage() {
  const { t } = await getDict();
  return <LegalPage title={t.legal.termsTitle} body={t.legal.terms} />;
}
