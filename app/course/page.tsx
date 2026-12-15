import { WinterCoursePage } from "./_components/winter-course-page";
import { winterCourseMetadata } from "@/lib/winter-course";

export const metadata = winterCourseMetadata("zh");

export default function CoursePage() {
  return <WinterCoursePage language="zh" />;
}
