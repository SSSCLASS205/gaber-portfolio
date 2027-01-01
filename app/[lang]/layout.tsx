import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "../globals.css";
import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";
import Header from "./Header";
import { SITE, LANGS } from "../site";

export const metadata: Metadata = { metadataBase: new URL(SITE) };
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system">
          <Header lang={lang} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
