import { sectionMetadata } from "@/lib/section-metadata";
import ResourcesPage from "../resources-page";

export const metadata = sectionMetadata("resources/public", "zh");

export default function Page() {
  return <ResourcesPage />;
}
