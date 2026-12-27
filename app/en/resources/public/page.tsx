import type { Metadata } from "next";
import ResourcesPage from "../../../resources/resources-page";

export const metadata: Metadata = {
  title: "Understanding AI Safety | Open Community for AI Safety China",
  description: "An introduction to AI safety through videos and books.",
  alternates: {
    canonical: "/en/resources/public",
    languages: { "zh-CN": "/resources/public", en: "/en/resources/public" },
  },
};

export default function Page() {
  return <ResourcesPage />;
}
