"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { use } from "react";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = use(params);
  const lang = resolvedParams.lang;
  const isArabic = lang === "ar";
  const pathname = usePathname();

  // This ensures that when you switch from /ar/ContactUs/ to English,
  // it takes you exactly to /en/ContactUs/
  const getUrlForLang = (targetLang: string) => {
    if (!pathname) return `/${targetLang}/`;
    const segments = pathname.split("/").filter(Boolean);
    segments[0] = targetLang; 
    return `/${segments.join("/")}/`;
  };

  return (
    <html lang={lang} dir={isArabic ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system">
          <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <nav className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md z-50">
              <div className="container mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
                <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
                  {/* Link to Homepage of current language */}
                  <Link href={`/${lang}/`}>
                    {isArabic ? 'جابر سعيد' : 'Gaber Said'}
                  </Link>
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    href={`/${lang}/ContactUs/`}
                    className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:opacity-90 transition-opacity"
                  >
                    {isArabic ? 'تواصل معنا' : 'Contact Us'}
                  </Link>

                  <Link
                    href={getUrlForLang(isArabic ? "en" : "ar")}
                    className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <span>{isArabic ? '🇬🇧 English' : '🇪🇬 العربية'}</span>
                  </Link>
                </div>
              </div>
            </nav>

            <main className="pt-24">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}