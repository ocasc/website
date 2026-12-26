"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "@/app/page.module.css";
import { useLanguage } from "@/lib/language-context";
import { JOIN_PATH } from "@/lib/site";

/**
 * 扫码关注公众号的弹窗。原来这个弹窗里的图是一张「文章码」
 * (mp.weixin.qq.com/s?...__biz=3700152896)，扫出来是一篇文章而不是账号页；
 * 2026-10-24 换成官方账号二维码 wechat-oa-qr.png（weixin.qq.com/r/…，永久有效）。
 *
 * 微信内置浏览器里没法扫自己屏幕上的码，所以那档文案改成「长按识别」——
 * 这一条是转化里最容易漏掉的细节。
 */
export function WeChatQrDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, language } = useLanguage();
  const q = t.home.qr;

  const dialogRef = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const prev = document.body.style.overflow;
    const opener = document.activeElement;
    dialog.showModal();
    // 矮屏上可滚动的内容容器也可能获得初始焦点，统一从标题开始。
    dialog.querySelector("h3")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      dialog.close();
      // React 可能已从 DOM 移除了弹窗，浏览器此时不会自动恢复焦点。
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open) return null;

  const inWeChat = typeof navigator !== "undefined" && /MicroMessenger/i.test(navigator.userAgent);

  return (
    <dialog
      ref={dialogRef}
      className={styles.modalBackdrop}
      aria-label={q.title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls = e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:enabled");
        const first = controls[0];
        const last = controls[controls.length - 1];
        const heading = e.currentTarget.querySelector("h3");
        if (e.shiftKey && (e.target === first || e.target === heading)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && e.target === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <div className={styles.modal} tabIndex={-1}>
        <h3 tabIndex={-1}>{q.title}</h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/wechat-oa-qr.png" alt={q.title} width={220} height={220} />
        <p className={styles.qrHint}>{inWeChat ? q.hintLongPress : q.hintScan}</p>
        <p className={styles.qrNote}>
          {q.afterFollow}
        </p>
        <p className={styles.qrAlt}>
          <a href={`${JOIN_PATH}?src=modal-form`}>
            {q.formFallback}
          </a>
        </p>
        <button type="button" onClick={onClose}>
          {language === "en" ? "Close" : "关闭"}
        </button>
      </div>
    </dialog>
  );
}
