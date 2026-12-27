import type { Metadata } from "next";
import { SITE_URL, OG_IMAGE_EN } from "@/lib/site";

const title = "Open Community for AI Safety China";
const description =
  "A professional network for Chinese-language readers working on AI safety: talks, paper reading, courses and in-person meetups.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en",
    languages: {
      "zh-CN": "/",
      en: "/en",
    },
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/en`,
    locale: "en_US",
    images: [OG_IMAGE_EN],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE_EN.url],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
