import { sectionMetadata } from "@/lib/section-metadata";
import { ProfessionalResources } from "../../resources/professional-resources";

export const metadata = sectionMetadata("resources", "en");

export default function Page() {
  return <ProfessionalResources language="en" />;
}