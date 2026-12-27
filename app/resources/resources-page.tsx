"use client";

import styles from "../page.module.css";
import tabs from "./resource-tabs.module.css";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { publicResources } from "@/lib/public-resources";
import { useLanguage } from "@/lib/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import { CommunityFooter } from "@/components/community-footer";
import { BrandMark } from "@/components/brand-mark";
import { localePath } from "@/lib/locale";
import { JoinCta } from "@/components/join-cta";


export default function ResourcesPage({ sparProjects, deadline }: { sparProjects?: ReactNode; deadline?: string }) {
  const { t, language } = useLanguage();
  const r = t.resourcesPage;
  const p = publicResources[language];
  const isPublic = usePathname().endsWith("/public");
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    if (!deadline) return;
    const cutoff = Date.parse(deadline);
    let timer: ReturnType<typeof setTimeout>;
    function check() {
      clearTimeout(timer);
      const remaining = cutoff - Date.now();
      if (remaining <= 0) setExpired(true);
      else timer = setTimeout(check, Math.min(remaining, 2_147_483_647));
    }
    check();
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [deadline]);

  const rowsOf = (rows: Array<{ name: string; kind: string; note: string; url: string }>) => (
    <>
      <div className={styles.listHead} aria-hidden="true">
        <span>{r.colName}</span>
        <span>{r.colKind}</span>
        <span>{r.colNote}</span>
      </div>
      {rows.map((row) => (
        <Fragment key={row.url}>
          <div className={styles.rRow}>
            <a
              className={styles.rName}
              href={row.url.startsWith("/") ? localePath(language, row.url) : row.url}
              {...(row.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {row.name}
              <span aria-hidden="true"> {row.url.startsWith("/") ? "→" : "↗"}</span>
            </a>
            <span className={styles.rKind}>{row.kind}</span>
            <span className={styles.rNote}>{row.note}</span>
          </div>
          {!isPublic && !expired && row.url === "https://sparai.org/" && sparProjects}
        </Fragment>
      ))}
    </>
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a href={localePath(language, "/")} className={styles.brand}>
            <BrandMark className={styles.brandMark} />
            <span className={`${styles.brandText} ${language === "en" ? styles.brandTextEn : ""}`}>{t.nav.siteName}</span>
          </a>

          <nav className={styles.navLinks}>
            <a href={localePath(language, "/#events")}>{t.nav.events}</a>
            <a href={localePath(language, "/resources")}>{t.nav.resources}</a>
            <a href={localePath(language, "/about")}>{t.nav.about}</a>
          </nav>

          <div className={styles.langSlot}>
            <LanguageSwitcher />
          </div>

          <JoinCta src="nav" label={t.home.hero.joinCta} small />
        </div>
        <div className={`${styles.wrap} ${styles.mobileNav}`}>
          <a href={localePath(language, "/#events")}>{t.nav.events}</a>
          <a href={localePath(language, "/resources")}>{t.nav.resources}</a>
          <a href={localePath(language, "/about")}>{t.nav.about}</a>
        </div>
      </header>

      <main>
        <div className={styles.wrap}>
          <section className={styles.heroPage}>
            <div>
              <h1 className={styles.h1}>{isPublic ? p.title : r.title}</h1>
              <p className={styles.lede}>{isPublic ? p.lede : r.lede}</p>
            </div>
          </section>

          <nav aria-label={p.navLabel} className={tabs.switcher}>
            <a href={localePath(language, "/resources")} aria-current={!isPublic ? "page" : undefined}>{p.professional}</a>
            <a href={localePath(language, "/resources/public")} aria-current={isPublic ? "page" : undefined}>{p.public}</a>
          </nav>

          {isPublic ? p.groups.map((group) => (
            <section key={group.title} className={styles.section}>
              <div className={styles.secHead}>
                <h2 className={styles.hSec}>{group.title}</h2>
              </div>
              {rowsOf(group.rows)}
            </section>
          )) : <>
          {r.stages.map((stage) => (
            <section key={stage.no} className={styles.section}>
              <div className={styles.secHead}>
                <div className={styles.stageTitle}>
                  <span className={styles.stageNo}>{stage.no}</span>
                  <h2 className={styles.hSec}>{stage.title}</h2>
                </div>
                <span className={styles.secAside}>{stage.note}</span>
              </div>
              {rowsOf(stage.rows)}
            </section>
          ))}

          <section className={styles.section}>
            <div className={styles.criteriaWrap}>
              <p className={styles.criteria}>{r.criteria}</p>
            </div>
          </section>

          {/* 读完三段路之后的第二个入口：以前这一页到底没有 CTA，读完即走 */}
          <section className={styles.section}>
            <div className={styles.endCta}>
              <p className={styles.endCtaText}>{r.endCta.text}</p>
              <JoinCta src="resources-end" label={r.endCta.button} />
            </div>
          </section>
          </>}
        </div>
        <CommunityFooter />
      </main>
    </div>
  );
}