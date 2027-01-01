import type { Metadata } from "next";
export const SITE = "https://gaber-civil.vercel.app";
export const LANGS = ["ar", "en"] as const;

export function pageMeta(lang: string, path: string, title: string, description: string): Metadata {
  const url = `/${lang}/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ar: `/ar/${path}`, en: `/en/${path}`, "x-default": `/ar/${path}` },
    },
    openGraph: {
      title, description, url, type: "profile", images: ["/image.jpeg"],
      locale: lang === "ar" ? "ar_EG" : "en_US",
    },
    twitter: { card: "summary", title, description, images: ["/image.jpeg"] },
  };
}
