import { sectionMetadata } from "@/lib/section-metadata";
import ResourcesPage from "../../../resources/resources-page";

export const metadata = sectionMetadata(
  "/resources/public",
  "en",
  "Understanding AI Safety | Open Community for AI Safety China",
  "An introduction to AI safety through videos and books.",
);

export default function Page() {
  return <ResourcesPage />;
}
