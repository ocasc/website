import { sectionMetadata } from "@/lib/section-metadata";
import { ProfessionalResources } from "./professional-resources";

export const metadata = sectionMetadata("resources", "zh");

export default function Page() {
  return <ProfessionalResources language="zh" />;
}