import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata(
  "/",
  "en",
  "Open Community for AI Safety China",
  "A professional network for Chinese-language readers working on AI safety: talks, paper reading, courses and in-person meetups.",
);

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
