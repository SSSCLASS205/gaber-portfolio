import type { MetadataRoute } from "next";
import { SITE, LANGS } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "ContactUs/"].flatMap((p) =>
    LANGS.map((l) => ({
      url: `${SITE}/${l}/${p}`,
      alternates: { languages: { ar: `${SITE}/ar/${p}`, en: `${SITE}/en/${p}` } },
    })),
  );
}
