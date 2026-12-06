"use client";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE, UI_COPY, t } from "../data/portfolio";
import { SketchPaperPlane } from "./NotionSketches";

export default function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      data-nav-id="contact"
      className="mx-auto max-w-5xl px-6 py-20 border-t border-neutral-100 dark:border-neutral-900"
    >
      <div className="max-w-xl reveal">
        <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
          {t(UI_COPY.contact.eyebrow, lang)}
        </p>
        <h2 className="mt-1 flex items-center gap-3 text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-tight text-neutral-950 dark:text-white">
          <span>{t(UI_COPY.contact.heading, lang)}</span>
          <SketchPaperPlane className="hidden sm:inline-block h-8 w-12 shrink-0 text-neutral-400 dark:text-neutral-500 -translate-y-0.5" />
        </h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-neutral-600 dark:text-neutral-400">
          {t(UI_COPY.contact.body, lang)}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center rounded-full bg-neutral-950 dark:bg-white px-5 py-2.5 text-[13.5px] font-medium text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            {PROFILE.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 px-4 py-2.5 text-[13px] font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            {copied ? t(UI_COPY.contact.copiedEmail, lang) : t(UI_COPY.contact.copyEmail, lang)}
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 px-5 py-2.5 text-[13.5px] font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 px-5 py-2.5 text-[13.5px] font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
