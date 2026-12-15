import { WinterCoursePage } from "../../course/_components/winter-course-page";
import { winterCourseMetadata } from "@/lib/winter-course";

export const metadata = winterCourseMetadata("en");

export default function CoursePage() {
  return <WinterCoursePage language="en" />;
}
