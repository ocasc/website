import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata(
  "/about",
  "zh",
  "关于我们 | AI安全开放社区",
  "了解 AI 安全开放社区的起源、使命、团队和发展历程。",
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
