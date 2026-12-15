export const COURSE_PATH = "/course";
export const COURSE_START = "2027-01-02";
export const COURSE_DEADLINE = "2026-12-26T22:00:00+08:00";

export const winterCourseBrief = {
  zh: {
    title: "冬季 AI 安全课程",
    starts: "2027 年 1 月 2 日",
    deadline: "2026 年 12 月 26 日 22:00",
    timeZone: "北京时间",
    startShort: "1 月 2 日开课",
    deadlineShort: "12 月 26 日 22:00 截止",
    homeLink: "查看课纲与报名",
  },
  en: {
    title: "Winter AI Safety Course",
    starts: "2 January 2027",
    deadline: "26 December 2026, 22:00",
    timeZone: "Beijing time (UTC+8)",
    startShort: "Starts 2 January",
    deadlineShort: "Apply by 26 December, 22:00",
    homeLink: "Syllabus and application",
  },
} as const;
