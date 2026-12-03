import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { EngineerContact } from "@/components/EngineerContact";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.contact.title, description: t.contact.meta };
}

export default async function ContactPage() {
  const { t } = await getDict();
  return (
    <div className="page-sheet">
    <div className="shell pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="red-led" aria-hidden />
            <p className="tech text-red">{t.contact.kicker}</p>
          </div>
          <h1 className="mt-6 text-6xl leading-[0.9] tracking-[-0.06em] md:text-7xl">{t.contact.h1}</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-mist">{t.contact.lede}</p>
          <div className="mt-10">
            <EngineerContact />
          </div>
        </header>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
    </div>
  );
}
