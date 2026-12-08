import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, IBM_Plex_Mono, Oswald } from "next/font/google";
import { ContourField } from "@/components/ContourField";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/components/I18nProvider";
import { Navbar } from "@/components/Navbar";
import { StoryMotionProvider } from "@/components/StoryMotion";
import { WitnessWipe } from "@/components/WitnessWipe";
import { getDict } from "@/i18n/server";
import { site } from "@/lib/site";
import "./globals.css";
import "./covers.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDict();
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s — ${site.fullName}` },
    description: t.meta.description,
    icons: {
      icon: "/brand/red-mark.png",
      apple: "/brand/red-mark.png",
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      siteName: site.name,
      type: "website",
      locale: locale === "ro" ? "ro_RO" : "en_US",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, t } = await getDict();
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} ${ibmPlexMono.variable} ${oswald.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-ink text-paper">
        <I18nProvider locale={locale} messages={t}>
          <StoryMotionProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-red focus:px-3 focus:py-2 focus:text-ink"
            >
              {t.skip}
            </a>
            <ContourField />
            <WitnessWipe />
            <Navbar />
            <main id="main" className="relative z-10 flex-1">
              {children}
            </main>
            <Footer />
          </StoryMotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
