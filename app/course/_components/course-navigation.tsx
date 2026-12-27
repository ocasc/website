"use client";

import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Globe } from "lucide-react";
import styles from "../course.module.css";

// Keep original #track-* deep links usable even with JavaScript disabled.
function currentWeek() {
  const nav = document.getElementById("course-track-overview");
  if (!nav) return;
  const top = nav.getBoundingClientRect().bottom;
  if (top > innerHeight || top < 0) return;
  const weeks = Array.from(document.querySelectorAll<HTMLElement>("#syllabus [data-week]"));
  // The scroll margin leaves a little of the preceding row under the sticky tabs.
  // Prefer the heading in that margin to the end of the preceding week.
  return weeks.find((week) => {
    const y = week.getBoundingClientRect().top;
    return y >= top - 6 && y <= top + 64;
  }) ?? weeks.find((week) => {
    const rect = week.getBoundingClientRect();
    return rect.top < top && rect.bottom > top;
  });
}

function selectedTrack() {
  if (location.hash === "#track-governance") return "governance";
  if (location.hash === "#track-technical") return "technical";
  return new URL(location.href).searchParams.get("track") === "governance" ? "governance" : "technical";
}

function updateTrack(track: string) {
  const syllabus = document.getElementById("syllabus");
  if (!syllabus) return;
  syllabus.dataset.selected = track;
  for (const link of syllabus.querySelectorAll("[data-track-head] a")) {
    if (link.id === `track-${track}-title`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

export function TrackNav({ label, children }: { label: string; children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const restore = () => updateTrack(selectedTrack());
    restore();
    const week = /^#week-[1-7]$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (week) week.scrollIntoView({ block: "start", behavior: "instant" });
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("popstate", restore);
    };
  }, []);

  function switchTrack(event: MouseEvent<HTMLElement>) {
    const link = (event.target as Element).closest("a");
    if (!link || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey || event.button !== 0) return;
    event.preventDefault();
    const track = link.hash.slice("#track-".length);
    const week = currentWeek();
    const url = new URL(location.href);
    url.hash = week ? week.id : link.hash;
    if (track === "governance") url.searchParams.set("track", track);
    else url.searchParams.delete("track");
    history.replaceState(null, "", url);
    updateTrack(track);
    if (week) week.scrollIntoView({ behavior: "instant", block: "start" });
    else nav.current?.scrollIntoView({ behavior: "instant", block: "nearest" });
  }
  return (
    <nav ref={nav} className={styles.columnHead} id="course-track-overview" aria-label={label} data-track-head="" onClick={switchTrack}>
      {children}
    </nav>
  );
}

export function CourseLanguageSwitch({ english }: { english: boolean }) {
  function switchLanguage() {
    const url = new URL(english ? "/course" : "/en/course", location.origin);
    const track = selectedTrack();
    if (track === "governance") url.searchParams.set("track", track);
    const week = currentWeek();
    const section = Array.from(document.querySelectorAll("#course-main section[id]")).find((node) => {
      const rect = node.getBoundingClientRect();
      return rect.top <= 145 && rect.bottom > 145;
    });
    url.hash = week?.id || (section?.id === "syllabus" ? `track-${track}` : section?.id || "");
    location.assign(url);
  }
  return (
    <button type="button" onClick={switchLanguage} className="flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors cursor-pointer px-2 py-1.5 rounded-lg hover:bg-surface-container">
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span>{english ? "中文" : "EN"}</span>
    </button>
  );
}
