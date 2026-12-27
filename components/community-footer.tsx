"use client";

import styles from "@/app/page.module.css";
import { IcpNotice } from "@/components/icp-notice";
import { useLanguage } from "@/lib/language-context";
import { CONTACT_EMAIL } from "@/lib/site";

export function CommunityFooter() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footerSlim}>
      <div className={styles.footerSlimIn}>
        <div className={styles.fSite}>{t.home.footer.site}</div>
        <div className={styles.fLinks}>
          <a href="https://space.bilibili.com/1770030225" target="_blank" rel="noopener noreferrer">
            {t.about.contact.bilibili}
          </a>
          <a href="https://www.zhihu.com/ring/host/1911472389268676936" target="_blank" rel="noopener noreferrer">
            {t.about.contact.circle}
          </a>
          <a href="https://www.linkedin.com/company/open-community-for-ai-safety-china" target="_blank" rel="noopener noreferrer">
            {t.about.contact.linkedin}
          </a>
          <a href="https://github.com/ocasc/doc" target="_blank" rel="noopener noreferrer">
            {t.about.contact.github}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{t.home.footer.email}</a>
          <IcpNotice />
        </div>
      </div>
    </footer>
  );
}
