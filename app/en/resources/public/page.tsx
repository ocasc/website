import { sectionMetadata } from "@/lib/section-metadata";
import ResourcesPage from "../../../resources/resources-page";

export const metadata = sectionMetadata("resources/public", "en");

export default function Page() {
  return <ResourcesPage />;
}
