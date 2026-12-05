"use client";
import { EXPERIENCES } from "../data/portfolio";
import { SketchBriefcaseIcon } from "./NotionSketches";

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-18 border-t border-neutral-100 dark:border-neutral-900">
      <div className="mb-8 reveal">
        <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
          Background
        </p>
        <h2 className="mt-1 inline-flex items-center gap-2.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
          <span>Experience</span>
          <SketchBriefcaseIcon className="h-5 w-6 text-neutral-400 dark:text-neutral-500" />
        </h2>
      </div>

      <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8 reveal"
          >
            <div className="md:col-span-4">
              <p className="text-[13px] text-neutral-400 dark:text-neutral-500">{exp.period}</p>
              <h3 className="mt-1 text-[16px] font-semibold text-neutral-950 dark:text-white">
                {exp.company}
              </h3>
              <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                {exp.type} · {exp.location}
              </p>
            </div>

            <div className="md:col-span-8">
              <h4 className="text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                {exp.role}
              </h4>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-neutral-600 dark:text-neutral-400 max-w-2xl">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
