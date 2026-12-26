import { sectionMetadata } from "@/lib/section-metadata";
import ResourcesPage from "../resources-page";

export const metadata = sectionMetadata(
  "/resources/public",
  "zh",
  "认识 AI 安全 · 公众入门 | AI安全中文社区",
  "通过视频和书籍了解 AI 安全。",
);

export default function Page() {
  return <ResourcesPage />;
}
