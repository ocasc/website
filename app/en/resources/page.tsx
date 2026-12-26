import { ProfessionalResources } from "../../resources/professional-resources";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata(
  "/resources",
  "en",
  "How to get into AI safety | Open Community for AI Safety China",
  "Explore AI safety courses, technical training, part-time projects and full-time fellowships.",
);

export default function Page() {
  return <ProfessionalResources language="en" />;
}
