"use client";
import type { CSSProperties } from "react";
import { useLanguage } from "../context/LanguageContext";
import { ABOUT, UI_COPY, t } from "../data/portfolio";
import { SketchLoop, SketchNotebookIcon } from "./NotionSketches";

export default function AboutSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="about"
      data-nav-id="about"
      className="mx-auto max-w-5xl px-6 py-18 border-t border-neutral-100 dark:border-neutral-900"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 items-start">
        <div className="md:col-span-7 reveal">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
            <SketchNotebookIcon className="h-4 w-4 text-neutral-400 dark:text-neutral-500" />
            <span>{t(UI_COPY.about.eyebrow, lang)}</span>
          </p>
          <h2 className="mt-1 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-snug text-neutral-950 dark:text-white">
            {t(ABOUT.heading, lang)}
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-neutral-600 dark:text-neutral-400">
            {ABOUT.paragraphs[lang].map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-7">
            <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500 mb-3">
              {t(UI_COPY.about.coreStack, lang)}
            </p>
            <div className="flex flex-wrap gap-2">
              {ABOUT.coreStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-neutral-100 dark:bg-neutral-900 px-3 py-1 text-[12.5px] font-medium text-neutral-700 dark:text-neutral-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5 grid grid-cols-2 gap-3.5">
          {ABOUT.stats.map((stat, idx) => (
            <div
              key={stat.label.en}
              className="reveal h-full"
              style={{ "--reveal-delay": `${idx * 85}ms` } as CSSProperties}
            >
              <div className="h-full rounded-2xl border-[1.5px] border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#111111] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-900/40 dark:hover:border-neutral-500 hover:shadow-[4px_4px_0_0_rgba(23,23,23,0.08)] dark:hover:shadow-[4px_4px_0_0_rgba(255,255,255,0.08)]">
                <p className="text-[12px] text-neutral-400 dark:text-neutral-500">
                  {t(stat.label, lang)}
                </p>
                <p className="mt-1.5 text-[16px] font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white">
                  {stat.label.en === "GPA" ? (
                    <span className="relative inline-block px-2 py-0.5">
                      {t(stat.value, lang)}
                      <SketchLoop className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] text-neutral-800 dark:text-neutral-300" />
                    </span>
                  ) : (
                    t(stat.value, lang)
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
