import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata(
  "/resources",
  "zh",
  "如何进入 AI 安全 | AI安全开放社区",
  "从课程与技术训练到兼职项目和全职研究机会，探索参与 AI 安全工作的路径。",
);

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
