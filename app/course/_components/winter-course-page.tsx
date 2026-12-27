import { BrandMark } from "@/components/brand-mark";
import { IcpNotice } from "@/components/icp-notice";
import { JoinCta } from "@/components/join-cta";
import { CourseLanguageSwitch, TrackNav } from "./course-navigation";
import { type Language, translations } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { CONTACT_EMAIL, OPERATOR_NAME } from "@/lib/site";
import { COURSE_FORM, COURSE_START, contributorRoles, portraits, schedule, winterCourse, type Contributor, type Profile } from "@/lib/winter-course";
import Image from "next/image";
import site from "../../page.module.css";
import styles from "../course.module.css";

export function WinterCoursePage({ language }: { language: Language }) {
  const t = translations[language];
  const c = winterCourse[language];
  const en = language === "en";
  const path = (href: string) => localePath(language, href);
  const siteLinks = [
    [path("/#events"), t.nav.events],
    [path("/resources"), t.nav.resources],
    [path("/about"), t.nav.about],
  ];
  const sections = [
    ["format", c.weeklyLink],
    ["apply", c.applicationLink],
  ];

  const profiles: Record<Contributor, Profile> = c.people;

  function renderPeople(team: readonly Contributor[], week: number) {
    if (!team.length) return null;
    return (
      <ul className={styles.speakerList} role="list">
        {team.map((key) => {
          const { name, titles, note } = profiles[key];
          const portrait = portraits[key];
          const role = contributorRoles[key];
          const firstWeek = schedule.findIndex(({ technical, governance }) =>
            [...technical, ...governance].some((member) => member === key),
          );
          return (
            <li className={styles.speaker} key={key} data-contributor={key} data-repeat={week > firstWeek || undefined}>
              {portrait ? (
                <Image unoptimized className={styles.avatar} data-avatar="portrait" src={`/course/portraits/${portrait}.webp`} width={56} height={56} alt={c.portraitLabel} />
              ) : (
                <svg className={styles.avatar} data-avatar="placeholder" viewBox="0 0 48 48" role="img" aria-label={c.placeholderLabel}><circle cx="24" cy="24" r="24" fill="#e4e0df" /><circle cx="24" cy="18" r="8" fill="#777273" /><path d="M9 39a15 15 0 0 1 30 0" fill="#777273" /></svg>
              )}
              <div>
                <div className={styles.creditLine}>
                  <strong>{name}</strong>
                  <span data-role={role}>{c.roles[role]}</span>
                </div>
                {week === firstWeek && (
                  <p className={styles.speakerTitles}>
                    {titles.map((title) => <span key={title}>{title}</span>)}
                    {note && <span>{note}</span>}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className={`${site.page} ${styles.course}`} lang={en ? "en" : "zh-CN"}>
      <header className={site.header}>
        <div className={`${site.wrap} ${site.nav} ${styles.headerNav}`}>
          <a className={site.brand} href={path("/")} aria-label={t.nav.siteName}>
            <BrandMark className={site.brandMark} />
            <span className={`${site.brandText} ${en ? site.brandTextEn : styles.compactWordmark}`}>{t.nav.siteName}</span>
          </a>
          <nav className={`${site.navLinks} ${styles.headerLinks}`} aria-label={en ? "Main navigation" : "站点导航"}>
            {siteLinks.map(([href, title]) => <a key={href} href={href}>{title}</a>)}
          </nav>
          <div className={site.langSlot}><CourseLanguageSwitch english={en} /></div>
          <JoinCta src="course-nav" label={t.home.hero.joinCta} className={styles.navJoin} small />
        </div>
        <nav className={`${site.wrap} ${site.mobileNav}`} aria-label={en ? "Main navigation" : "站点导航"}>
          {siteLinks.map(([href, title]) => <a key={href} href={href}>{title}</a>)}
        </nav>
      </header>

      <main className={site.wrap} id="course-main">
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.season}>
              {en && `${c.startsLabel} `}<time dateTime={COURSE_START}>{c.starts}</time>{!en && c.startsLabel}
              {en ? " · Taught in Chinese" : " · 中文研讨"}
            </p>
            <h1 className={en ? styles.titleEn : styles.title}>{c.title}</h1>
            <p className={styles.lede}>{c.intro}</p>
            <p className={styles.review}>{c.reviewNote}</p>
            <div className={styles.actions}>
              <a id="course-form" className={`${site.btn} ${site.btnSolid} ${styles.primary}`} href={COURSE_FORM}>{c.apply}</a>
              <a className={styles.jumpLink} href="#syllabus">{c.syllabusLink}</a>
            </div>
            <p className={styles.platform}>{c.applyPlatform}</p>
          </div>
          <aside className={styles.facts} aria-labelledby="course-glance">
            <h2 id="course-glance">{c.glance}</h2>
            <dl>
              <div><dt>{en ? "Choose one" : "选择方向"}</dt><dd>{c.choice}</dd></div>
              <div><dt>{c.formatLabel}</dt><dd>{c.format}</dd></div>
              <div><dt>{c.placesLabel}</dt><dd>{c.places}</dd></div>
            </dl>
            <a className={styles.feeLink} href="#apply">{en ? "Tuition and scholarships" : "学费与全额奖学金"}</a>
          </aside>
        </div>

        <section className={`${styles.section} ${styles.syllabus}`} id="syllabus" aria-labelledby="syllabus-title">
          {/* Old team links now lead straight to the shared calendar. */}
          <span id="speakers" className={styles.alias} />
          <span id="team-title" className={styles.alias} />
          <span id="teaching-assistants" className={styles.alias} />
          <div className={styles.sectionIntro}>
            <div className={styles.syllabusHeading}>
              <h2 id="syllabus-title">{c.study}</h2>
              <nav className={styles.sections} aria-label={c.navLabel}>
                {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
              </nav>
            </div>
            <p>{c.studyIntro}</p>
          </div>
          {c.track.map((track) => <span className={styles.trackAnchor} id={track.id} key={track.id} />)}
          <TrackNav label={c.trackNavLabel}>
            {c.track.map((track) => (
              <a key={track.id} id={`${track.id}-title`} aria-describedby={`${track.id}-fit`} href={`#${track.id}`}>{track.name}</a>
            ))}
          </TrackNav>
          <div className={styles.trackSummaries}>
            {c.track.map((track) => (
              <p key={track.id} id={`${track.id}-fit`} data-fit={track.stream}>{track.summary}</p>
            ))}
          </div>
          <ol className={styles.weekList} role="list">
            {schedule.map((slot, i) => (
              <li className={styles.chapter} key={slot.date} id={`week-${i + 1}`} data-week={i + 1}>
                <h3 className={styles.byline}>
                  <span>{en ? `Week ${i + 1}` : `第 ${i + 1} 周`}</span>
                  <time dateTime={slot.date}>{slot[language]}{i === 5 && (en ? " (proposed)" : "（拟）")}</time>
                </h3>
                <div className={styles.tracks}>
                  {c.track.map((track) => {
                    const [title, question] = track.weeks[i];
                    return (
                      <div className={styles.track} key={track.id} data-session={track.stream} role="group" aria-labelledby={`${track.id}-title`}>
                        <h4>{title}</h4>
                        <p className={styles.question}>{question}</p>
                        {i === 6 && <p className={styles.example} data-example={track.stream}>{c.examples[track.stream]}</p>}
                        {renderPeople(slot[track.stream], i)}
                      </div>
                    );
                  })}
                </div>
                {i === 1 && <p className={styles.breakNote} data-break="spring">{c.breakNote}</p>}
              </li>
            ))}
          </ol>
        </section>

        <section className={`${styles.section} ${styles.editorial}`} id="format" aria-labelledby="format-title">
          <div>
            <h2 id="format-title">{c.learning}</h2>
            <p className={styles.weeklyNote}>{c.format}</p>
          </div>
          <div>
            <ol className={styles.routine} role="list">
              {c.weeklySteps.map(({ title, body }) => (
                <li key={title}><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
            <div className={styles.activities}>
              {c.otherActivities.map(({ title, body }) => (
                <div key={title}><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.editorial}`} aria-labelledby="finish-title">
          <h2 id="finish-title">{c.finish}</h2>
          <div>
            <div className={styles.rows}>
              {c.finishItems.map(({ title, body }) => (
                <div className={styles.row} key={title}><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.editorial}`} id="feedback" aria-labelledby="feedback-title">
          <div>
            <h2 id="feedback-title">{c.feedbackTitle}</h2>
            <p className={styles.feedbackNote}>{c.feedbackNote}</p>
          </div>
          <div className={styles.quotes}>
            {c.feedbackQuotes.map((quote) => (
              <blockquote key={quote}>“{quote}”</blockquote>
            ))}
          </div>
        </section>

        <div className={styles.enrolment}>
          <section className={`${styles.section} ${styles.editorial}`} id="apply" aria-labelledby="apply-title">
            <h2 id="apply-title">{c.application}</h2>
            <div>
              <ol className={styles.steps}>
                {c.applicationSteps.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>
                      {step.body}
                      {"reviewPolicy" in step && <span className={styles.reviewPolicy}>{step.reviewPolicy}</span>}
                      {"syllabus" in step && <> <a href="#syllabus">{step.syllabus}</a></>}
                    </p>
                  </li>
                ))}
              </ol>
              <div className={styles.tuition}>
                <h3>{c.tuitionTitle}</h3>
                <p>{c.tuition}</p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{c.feeContact}</a>
              </div>
              <div className={styles.closingAction}>
                <a className={`${site.btn} ${site.btnSolid} ${styles.primary}`} href={COURSE_FORM}>{c.apply}</a>
                <p className={styles.closingNote}>{c.applyPlatform}</p>
              </div>
            </div>
          </section>

          <section className={`${styles.section} ${styles.editorial}`} id="faq" aria-labelledby="faq-title">
            <h2 id="faq-title">{c.faqTitle}</h2>
            <div className={styles.faq}>
              {c.faq.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className={`${site.wrap} ${styles.footer}`}>
        <div><strong>{t.nav.siteName}</strong><p>{OPERATOR_NAME[language]} · <IcpNotice /></p></div>
        <nav aria-label={en ? "Footer links" : "页脚链接"}>
          <a href={path("/")}>{c.home}</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{en ? "Contact" : "联系我们"}</a>
        </nav>
      </footer>
    </div>
  );
}