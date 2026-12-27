import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("about", "zh");

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
