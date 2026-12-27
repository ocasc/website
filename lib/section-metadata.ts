import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { OG_IMAGE, OG_IMAGE_EN } from "@/lib/site";

const sections = {
  about: {
    zh: ["关于 AI安全开放社区 | OCASC", "了解社区的起源、运营团队和联系方式。"],
    en: ["About OCASC | Open Community for AI Safety China", "How the community began, who runs it and how to get in touch."],
  },
  resources: {
    zh: ["AI 安全学习与研究资源 | OCASC", "从基础课程到研究项目，按学习阶段查找 AI 安全资源。"],
    en: ["AI safety courses and research opportunities | OCASC", "Explore AI safety courses, research projects and fellowships by stage of study."],
  },
  "resources/public": {
    zh: ["认识 AI 安全 · 公众入门 | AI安全开放社区", "通过视频和书籍了解 AI 安全。"],
    en: ["Understanding AI Safety | Open Community for AI Safety China", "An introduction to AI safety through videos and books."],
  },
} as const;

export function sectionMetadata(section: keyof typeof sections, language: Language): Metadata {
  const [title, description] = sections[section][language];
  const languages = { "zh-CN": `/${section}`, en: `/en/${section}` };
  const en = language === "en";
  const canonical = en ? languages.en : languages["zh-CN"];
  const image = en ? OG_IMAGE_EN : { ...OG_IMAGE, alt: "AI安全开放社区" };
  return {
    title, description,
    alternates: { canonical, languages },
    openGraph: { title, description, url: canonical, siteName: "OCASC", type: "website", locale: en ? "en_US" : "zh_CN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
