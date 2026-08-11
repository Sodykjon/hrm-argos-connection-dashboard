import type { Metadata } from "next";
import { Golos_Text, IBM_Plex_Mono, PT_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AppChrome } from "@/components/AppChrome";
import { SvgDefs } from "@/components/ui/SvgDefs";
import { getLang, getS } from "@/lib/i18n/server";
import { htmlLang } from "@/lib/i18n";
import { LangProvider } from "@/lib/i18n/client";

// Three faces, three jobs (design system D9/D10). All Cyrillic-native, all
// loaded with the `cyrillic` subset — the interface is Uzbek Cyrillic, and a
// Latin-only subset would fall back to a system face mid-word.

// Interface words, prose, labels, table cells, nav.
const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Digits, %, units, dates and codes. Never sets a Cyrillic word.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600"],
  display: "swap",
});

// The conclusion sentence, <h1>, section and panel titles.
const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
});

// Depends on the language cookie, so it resolves at request time.
export async function generateMetadata(): Promise<Metadata> {
  const S = await getS();
  return { title: S.appTitle, description: S.appDescription };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();
  return (
    <html
      lang={htmlLang(lang)}
      className={`${golos.variable} ${plexMono.variable} ${ptSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {/* The two hatch patterns, defined once so every ShtatRule on the page
            can reference them by id (component contract §1.2). */}
        <SvgDefs />
        <LangProvider lang={lang}>
          <AppChrome header={<SiteHeader />} footer={<SiteFooter />}>
            {children}
          </AppChrome>
        </LangProvider>
      </body>
    </html>
  );
}
