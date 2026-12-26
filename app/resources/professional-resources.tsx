import { connection } from "next/server";
import { sparSpring2027, isSparSpring2027Open } from "@/lib/spar-projects";
import ResourcesPage from "./resources-page";
import styles from "./resource-tabs.module.css";

export async function ProfessionalResources({ language }: { language: "zh" | "en" }) {
  await connection();
  const round = sparSpring2027;
  if (!isSparSpring2027Open(Date.now())) return <ResourcesPage />;

  return <ResourcesPage deadline={round.deadline} sparProjects={(
    <div className={styles.sparProjects} data-spar-projects>
      <p id="spar-projects-label" className={styles.sparLabel}>{round.label[language]}</p>
      <p className={styles.sparLabel}>
        {language === "zh" ? "申请截止：" : "Apply by: "}
        <time dateTime={round.deadline}>
          {language === "zh" ? "2027 年 1 月 14 日 20:00（北京时间）" : "14 January 2027 at 20:00 Beijing time (12:00 UTC)"}
        </time>
      </p>
      <ul role="list" aria-labelledby="spar-projects-label">
        {round.projects.map(({ url, ...text }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {text[language].name} <span aria-hidden="true">↗</span>
            </a>
            <p>{text[language].note}</p>
          </li>
        ))}
      </ul>
    </div>
  )} />;
}