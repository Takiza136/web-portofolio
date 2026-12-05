"use client";
import { PROFILE } from "../data/portfolio";
import { SketchPaperPlane } from "./NotionSketches";

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-xl reveal">
        <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">Contact</p>
        <h2 className="mt-1 flex items-center gap-3 text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-tight text-neutral-950 dark:text-white">
          <span>Let&apos;s build something useful together.</span>
          <SketchPaperPlane className="hidden sm:inline-block h-7 w-10 shrink-0 text-neutral-400 dark:text-neutral-500 -translate-y-0.5" />
        </h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-neutral-600 dark:text-neutral-400">
          I&apos;m open to software engineering roles, internships, and technical collaborations.
          Feel free to reach out via email or connect on GitHub.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center rounded-full bg-neutral-950 dark:bg-white px-5 py-2.5 text-[13.5px] font-medium text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            {PROFILE.email}
          </a>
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
