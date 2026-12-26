import { BrandMark } from "@/components/brand-mark";
import { IcpNotice } from "@/components/icp-notice";
import { JoinCta } from "@/components/join-cta";
import { LanguageSwitcher } from "@/components/language-switcher";
import { type Language, translations } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { CONTACT_EMAIL, OPERATOR_NAME } from "@/lib/site";
import { COURSE_FORM, COURSE_START, portraits, schedule, teachingPreview, winterCourse, type Contributor, type Profile } from "@/lib/winter-course";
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
    ["example", en ? "Team & case" : "团队与示例"],
    ["syllabus", en ? "Syllabus" : "七周课纲"],
    ["format", en ? "Format" : c.learning],
    ["apply", en ? "Applying" : c.application],
  ];

  const verification = schedule[5];
  const profiles: Record<Contributor, Profile> = c.people;

  function renderPeople(team: readonly Contributor[], week?: number) {
    return (
      <ul className={styles.speakerList} role="list">
        {team.map((key) => {
          const { name, titles, note } = profiles[key];
          const portrait = portraits[key];
          const topic = week === undefined && teachingPreview.find((item) => item.key === key)?.[language];
          const firstWeek = schedule.findIndex(({ technical, governance }) =>
            [...technical, ...governance].some((member) => member === key),
          );
          return (
            <li className={styles.speaker} key={key} data-contributor={key}>
              {portrait ? (
                <Image unoptimized className={styles.avatar} data-avatar="portrait" src={`/course/portraits/${portrait}.webp`} width={56} height={56} alt={c.portraitLabel} />
              ) : (
                <svg className={styles.avatar} data-avatar="placeholder" viewBox="0 0 48 48" role="img" aria-label={c.placeholderLabel}><circle cx="24" cy="24" r="24" fill="#e4e0df" /><circle cx="24" cy="18" r="8" fill="#777273" /><path d="M9 39a15 15 0 0 1 30 0" fill="#777273" /></svg>
              )}
              <div>
                <div className={styles.personLine}>
                  <strong>{name}</strong>
                  {topic && <span data-topic="">{topic}</span>}
                </div>
                <p className={styles.speakerTitles}>
                  {titles.map((title) => <span key={title}>{title}</span>)}
                  {note && week === firstWeek && <span>{note}</span>}
                </p>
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
          <div className={site.langSlot}><LanguageSwitcher /></div>
          <JoinCta src="course-nav" label={t.home.hero.joinCta} className={styles.navJoin} small />
        </div>
        <nav className={`${site.wrap} ${site.mobileNav}`} aria-label={en ? "Main navigation" : "站点导航"}>
          {siteLinks.map(([href, title]) => <a key={href} href={href}>{title}</a>)}
        </nav>
      </header>

      <main className={site.wrap} id="course-main">
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.season}>{c.season}</p>
            <h1 className={en ? styles.titleEn : styles.title}>{c.title}</h1>
            <p className={styles.lede}>{c.intro}</p>
            <div className={styles.actions}>
              <a id="course-form" className={`${site.btn} ${site.btnSolid} ${styles.primary}`} href={COURSE_FORM}>{c.apply}</a>
              <a className={styles.jumpLink} href="#syllabus">{c.syllabusLink}</a>
            </div>
            <p className={styles.platform}>{c.applyPlatform}</p>
          </div>
          <aside className={styles.facts} aria-labelledby="course-glance">
            <h2 id="course-glance">{c.glance}</h2>
            <dl>
              <div><dt>{c.startLabel}</dt><dd><time dateTime={COURSE_START}>{c.starts}</time></dd></div>
              <div><dt>{c.formatLabel}</dt><dd>{c.format}</dd></div>
              <div><dt>{c.placesLabel}</dt><dd>{c.places}<small>{c.admissions}</small></dd></div>
            </dl>
          </aside>
        </div>

        <nav className={styles.trackChooser} aria-labelledby="course-track-overview">
          <h2 id="course-track-overview">{c.trackNavLabel}</h2>
          <ul role="list">
            {c.track.map((track) => (
              <li key={track.id}>
                <a href={`#${track.id}`}>{track.name}</a>
                <p>{track.summary}</p>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.sections} aria-label={c.navLabel}>
          <ul role="list" style={{ gridTemplateColumns: `repeat(${sections.length}, auto)` }}>
            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>

        <section className={styles.section} id="example" aria-labelledby="team-title example-title">
          <div className={styles.teachingPreview} id="speakers">
            <h2 id="team-title">{c.teamHeading}</h2>
            <p>{c.teamNote}</p>
            {renderPeople(teachingPreview.map(({ key }) => key))}
          </div>
          <div className={styles.sectionIntro}>
            <h2 id="example-title">{c.compare}</h2>
            <p className={styles.byline}>
              <b>{c.exampleTitle}</b>
              <time dateTime={verification.date}>{verification[language]}{en ? " (proposed)" : "（拟）"}</time>
            </p>
            <p>{c.scenario}</p>
          </div>
          <div className={styles.examples}>
            {c.track.map((track, i) => (
              <div className={styles.chapter} key={track.id}>
                <h3 className={styles.byline}>{track.name}</h3>
                <p className={styles.question}>{c.questions[i]}</p>
              </div>
            ))}
          </div>
          <p className={styles.caption}>{c.exampleNote}</p>
        </section>

        <section className={styles.section} id="syllabus" aria-labelledby="syllabus-title">
          <div className={styles.sectionIntro}>
            <h2 id="syllabus-title">{c.study}</h2>
            <p>{c.studyIntro}</p>
            <p>{c.calendar}</p>
            <p>{c.breakNote}</p>
          </div>
          <div className={styles.opening} id="teaching-assistants">
            <h3 className={styles.byline}>
              <b>{c.opening}{en ? " " : "："}{profiles.sarah.name}</b>
              <time dateTime={COURSE_START}>{schedule[0][language]}</time>
            </h3>
          </div>
          <div className={styles.tracks}>
            {c.track.map((track) => (
              <section className={styles.track} key={track.id} id={track.id} aria-labelledby={`${track.id}-title`}>
                <header><h3 id={`${track.id}-title`}>{track.name}<span className={styles.trackDetail}>{en ? " syllabus" : "课纲"}</span></h3><p>{track.fit}</p></header>
                <ol className={styles.weekList} role="list">
                  {schedule.map((slot, i) => {
                    const [title, question] = track.weeks[i];
                    return (
                      <li className={styles.chapter} key={slot.date} data-week={i + 1}>
                        <h4>
                          <span className={styles.byline}>
                            <span>{en ? `Week ${i + 1}` : `第 ${i + 1} 周`}</span>
                            <time dateTime={slot.date}>{slot[language]}</time>
                          </span>
                          <b>{title}</b>
                        </h4>
                        <p className={styles.question}>{question}</p>
                        {renderPeople(slot[track.stream], i)}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
          <p className={styles.caption}>{c.curriculumCredit}</p>
        </section>

        <section className={`${styles.section} ${styles.editorial}`} id="format" aria-labelledby="format-title">
          <h2 id="format-title">{c.learning}</h2>
          <div className={styles.rows}>
            {c.learningItems.map(({ title, body }) => (
              <div className={styles.row} key={title}><h3>{title}</h3><p>{body}</p></div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.editorial}`} aria-labelledby="finish-title">
          <h2 id="finish-title">{c.finish}</h2>
          <div>
            <p className={styles.prose}>{c.finishIntro}</p>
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

        <section className={`${styles.section} ${styles.editorial}`} id="apply" aria-labelledby="apply-title">
          <h2 id="apply-title">{c.application}</h2>
          <div>
            <ol className={styles.steps}>
              {c.applicationSteps.map(({ title, body }, i) => (
                <li className={styles.row} key={title}>
                  <span className={styles.week} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </li>
              ))}
            </ol>
            <div className={styles.closingAction}>
              <a className={`${site.btn} ${site.btnSolid} ${styles.primary}`} href={COURSE_FORM}>{c.apply}</a>
              <p className={styles.closingNote}>{c.admissions}</p>
            </div>
          </div>
        </section>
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
