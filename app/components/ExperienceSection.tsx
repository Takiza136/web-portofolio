"use client";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { TIMELINE, UI_COPY, t } from "../data/portfolio";
import { SketchBriefcaseIcon } from "./NotionSketches";

type TrackFilter = "all" | "work" | "education";

export default function ExperienceSection() {
  const { lang } = useLanguage();
  const [track, setTrack] = useState<TrackFilter>("all");

  const items = TIMELINE.filter((item) => (track === "all" ? true : item.track === track));

  return (
    <section
      id="experience"
      data-nav-id="experience"
      className="mx-auto max-w-5xl px-6 py-18 border-t border-neutral-100 dark:border-neutral-900"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-3 reveal">
        <div>
          <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
            {t(UI_COPY.experience.eyebrow, lang)}
          </p>
          <h2 className="mt-1 inline-flex items-center gap-2.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
            <span>{t(UI_COPY.experience.title, lang)}</span>
            <SketchBriefcaseIcon className="h-5 w-6 text-neutral-400 dark:text-neutral-500" />
          </h2>
        </div>

        <div className="flex items-center gap-5 text-[13.5px]">
          {(
            [
              { id: "all", label: t(UI_COPY.experience.tabAll, lang) },
              { id: "work", label: t(UI_COPY.experience.tabWork, lang) },
              { id: "education", label: t(UI_COPY.experience.tabEducation, lang) },
            ] as const
          ).map((tab) => {
            const active = track === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTrack(tab.id)}
                className={`relative pb-3 -mb-[13px] transition-colors cursor-pointer ${
                  active
                    ? "font-medium text-neutral-950 dark:text-white border-b-2 border-neutral-950 dark:border-white"
                    : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <p className="text-[13px] text-neutral-400 dark:text-neutral-500">
                {t(item.period, lang)}
              </p>
              <h3 className="mt-1 text-[16px] font-semibold text-neutral-950 dark:text-white">
                {item.organization}
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12.5px] text-neutral-500 dark:text-neutral-400">
                <span className="rounded-full bg-neutral-100 dark:bg-neutral-900 px-2.5 py-0.5 text-[11.5px] font-medium text-neutral-700 dark:text-neutral-300">
                  {t(item.badge, lang)}
                </span>
                <span>{item.location}</span>
              </div>
            </div>

            <div className="md:col-span-8">
              <h4 className="text-[15.5px] font-medium text-neutral-950 dark:text-white">
                {t(item.role, lang)}
              </h4>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-neutral-600 dark:text-neutral-400 max-w-2xl">
                {t(item.summary, lang)}
              </p>
              <ul className="mt-3.5 space-y-1.5 text-[13.5px] leading-[1.65] text-neutral-600 dark:text-neutral-400 max-w-2xl">
                {item.bullets[lang].map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
