"use client";
import Image from "next/image";
import { PROFILE } from "../data/portfolio";
import { SketchDeveloperScene, SketchUnderline } from "./NotionSketches";

const HIGHLIGHTS = [
  {
    label: "Currently",
    value: "Final-year IT Thesis & weekly open-source tools",
  },
  {
    label: "Latest release",
    value: "deslop-id — Indonesian AI writing detector",
    href: "https://deslop-id.vercel.app",
  },
  {
    label: "Experience",
    value: "Government Support Intern · PT Telkom Indonesia",
  },
  {
    label: "Location",
    value: "Pekanbaru, Indonesia · GPA 3.72",
  },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: Profile & Headline */}
        <div className="lg:col-span-7">
          <div className="mb-7 flex items-center gap-3.5 reveal">
            <div className="h-12 w-12 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900 ring-1 ring-neutral-200/80 dark:ring-neutral-800 shrink-0">
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={48}
                height={48}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[14px] font-medium text-neutral-950 dark:text-white">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-[12.5px] text-neutral-500 dark:text-neutral-400">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>{PROFILE.availability}</span>
              </p>
            </div>
          </div>

          <h1 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold tracking-[-0.03em] leading-[1.15] text-neutral-950 dark:text-white reveal">
            IT Student &amp;{" "}
            <span className="relative inline-block">
              Software Developer.
              <SketchUnderline className="absolute -bottom-1.5 left-0 w-full h-3 text-neutral-900/75 dark:text-neutral-200/75 pointer-events-none" />
            </span>
          </h1>

          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-neutral-500 dark:text-neutral-400 max-w-xl reveal">
            {PROFILE.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 reveal">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 dark:bg-white px-5 py-2.5 text-[13px] font-medium text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              View selected work
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 px-5 py-2.5 text-[13px] font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-[13px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right: Clean Snapshot Card with bold Notion character sketch + subtle dot-grid */}
        <div className="lg:col-span-5 reveal">
          <div className="rounded-2xl border-[1.5px] border-neutral-200/90 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/80 overflow-hidden shadow-[4px_4px_0_0_rgba(23,23,23,0.06)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.05)]">
            <div className="bg-sketch-dots border-b border-neutral-200/80 dark:border-neutral-800 px-5 pt-4 pb-3">
              <SketchDeveloperScene className="w-full max-w-[285px] mx-auto h-auto text-neutral-950 dark:text-neutral-100" />
            </div>
            <div className="p-6">
              <p className="text-[12px] font-medium text-neutral-400 dark:text-neutral-500">
                Snapshot
              </p>
              <dl className="mt-4 divide-y divide-neutral-200/70 dark:divide-neutral-800">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-[11.5px] text-neutral-400 dark:text-neutral-500">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[13.5px] font-medium text-neutral-900 dark:text-neutral-100">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline underline-offset-4"
                        >
                          {item.value} ↗
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
