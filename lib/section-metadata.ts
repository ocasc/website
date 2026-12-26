import type { Metadata } from "next";
import type { Language } from "./i18n";
import { localePath } from "./locale";
import { OG_IMAGE, OG_IMAGE_EN, SITE_URL } from "./site";

export function sectionMetadata(
  path: string,
  language: Language,
  title: string,
  description: string,
): Metadata {
  const canonical = localePath(language, path);
  const image = language === "en" ? OG_IMAGE_EN : OG_IMAGE;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { "zh-CN": path, en: localePath("en", path) },
    },
    openGraph: {
      title,
      description,
      url: new URL(canonical, SITE_URL),
      siteName: "OCASC",
      type: "website",
      locale: language === "en" ? "en_US" : "zh_CN",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
