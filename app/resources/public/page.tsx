import type { Metadata } from "next";
import ResourcesPage from "../resources-page";

export const metadata: Metadata = {
  title: "认识 AI 安全 · 公众入门 | AI安全中文社区",
  description: "通过视频和书籍了解 AI 安全。",
  alternates: {
    canonical: "/resources/public",
    languages: { "zh-CN": "/resources/public", en: "/en/resources/public" },
  },
};

export default function Page() {
  return <ResourcesPage />;
}
