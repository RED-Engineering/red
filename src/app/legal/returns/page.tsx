import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.legal.returnsTitle };
}

export default async function ReturnsPage() {
  const { t } = await getDict();
  return <LegalPage title={t.legal.returnsTitle} body={t.legal.returns} />;
}