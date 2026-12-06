"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS, UI_COPY, t, type ProjectItem } from "../data/portfolio";
import {
  SketchProjectDeslop,
  SketchProjectLab,
  SketchProjectPaddy,
  SketchProjectVillage,
  SketchWindowIcon,
} from "./NotionSketches";

type FilterTab = "all" | "live" | "coursework";

function ProjectIllustration({ id, large = false }: { id: string; large?: boolean }) {
  const cls = large
    ? "h-[84px] w-auto text-neutral-900 dark:text-neutral-100"
    : "h-[68px] w-auto text-neutral-900 dark:text-neutral-100 transition-transform duration-300 group-hover:-translate-y-0.5";
  switch (id) {
    case "deslop-id":
      return <SketchProjectDeslop className={cls} />;
    case "skripsi-paddy":
      return <SketchProjectPaddy className={cls} />;
    case "web-desa":
      return <SketchProjectVillage className={cls} />;
    default:
      return <SketchProjectLab className={cls} />;
  }
}

export default function ProjectsGrid() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterTab>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  const visibleProjects = PROJECTS.filter((p) => {
    if (filter === "live") return Boolean(p.liveUrl);
    if (filter === "coursework") return !p.liveUrl;
    return true;
  });

  return (
    <section
      id="work"
      data-nav-id="work"
      className="mx-auto max-w-5xl px-6 py-18 border-t border-neutral-100 dark:border-neutral-900"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-3 reveal">
        <div>
          <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
            {t(UI_COPY.projects.eyebrow, lang)}
          </p>
          <h2 className="mt-1 inline-flex items-center gap-2.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
            <span>{t(UI_COPY.projects.title, lang)}</span>
            <SketchWindowIcon className="h-5 w-6 text-neutral-400 dark:text-neutral-500" />
          </h2>
        </div>

        {/* Clean Mobbin underline filter tabs */}
        <div className="flex items-center gap-5 text-[13.5px]">
          {(
            [
              { id: "all", label: `${t(UI_COPY.projects.tabAll, lang)} (${PROJECTS.length})` },
              { id: "live", label: t(UI_COPY.projects.tabLive, lang) },
              { id: "coursework", label: t(UI_COPY.projects.tabExplorations, lang) },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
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

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <div
            key={project.id}
            className="reveal h-full"
            style={{ "--reveal-delay": `${(idx % 2) * 110}ms` } as CSSProperties}
          >
          <article
            className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-900/40 dark:hover:border-neutral-500 hover:shadow-[4px_4px_0_0_rgba(23,23,23,0.08)] dark:hover:shadow-[4px_4px_0_0_rgba(255,255,255,0.08)]"
          >
            {/* Notion-style monochrome sketch header strip */}
            <button
              type="button"
              onClick={() => setActiveProject(project)}
              aria-label={`${t(UI_COPY.projects.caseStudy, lang)}: ${project.title}`}
              className="bg-sketch-dots relative flex w-full items-center justify-center border-b border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-neutral-900/50 py-5 px-6 cursor-pointer"
            >
              <span className="absolute top-3.5 left-4 text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
                {project.index} / {project.year}
              </span>
              <ProjectIllustration id={project.id} />
            </button>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-[12px] text-neutral-400 dark:text-neutral-500">
                  {t(project.category, lang)}
                </p>

                <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.65] text-neutral-600 dark:text-neutral-400">
                  {t(project.summary, lang)}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-100 dark:bg-neutral-900 px-2.5 py-1 text-[11.5px] font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 dark:border-neutral-800 pt-4 text-[13px]">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="font-medium text-neutral-950 dark:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  {t(UI_COPY.projects.caseStudy, lang)} →
                </button>

                <div className="flex items-center gap-3.5 text-[12.5px]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      {t(UI_COPY.projects.liveDemo, lang)} ↗
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 dark:text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      {t(UI_COPY.projects.sourceCode, lang)} ↗
                    </a>
                  )}
                  {!project.liveUrl && !project.repoUrl && project.note && (
                    <span className="text-neutral-400 dark:text-neutral-500">
                      {t(project.note, lang)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
          </div>
        ))}
      </div>

      {/* Case Study Detail Modal (Notion-style monochrome sheet) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-[1.5px] border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111111] shadow-2xl"
          >
            {/* Sketch banner */}
            <div className="bg-sketch-dots relative flex items-center justify-center border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/60 px-6 py-7">
              <span className="absolute top-4 left-5 text-[12px] font-medium text-neutral-400 dark:text-neutral-500">
                {activeProject.index} / {activeProject.year}
              </span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={t(UI_COPY.projects.modalClose, lang)}
                className="absolute top-3.5 right-4 rounded-full bg-white/90 dark:bg-neutral-900/90 px-3 py-1 text-[12px] font-medium text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
              >
                {t(UI_COPY.projects.modalClose, lang)} (Esc)
              </button>
              <ProjectIllustration id={activeProject.id} large />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
                  {t(activeProject.category, lang)} · {t(activeProject.role, lang)}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-neutral-600 dark:text-neutral-400">
                  {t(activeProject.summary, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-neutral-50 dark:bg-neutral-900/70 p-4">
                  <p className="text-[12px] font-medium text-neutral-400 dark:text-neutral-500">
                    {t(UI_COPY.projects.modalProblem, lang)}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-neutral-700 dark:text-neutral-300">
                    {t(activeProject.problem, lang)}
                  </p>
                </div>
                <div className="rounded-xl bg-neutral-50 dark:bg-neutral-900/70 p-4">
                  <p className="text-[12px] font-medium text-neutral-400 dark:text-neutral-500">
                    {t(UI_COPY.projects.modalSolution, lang)}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-neutral-700 dark:text-neutral-300">
                    {t(activeProject.solution, lang)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-neutral-400 dark:text-neutral-500 mb-2.5">
                  {t(UI_COPY.projects.modalHighlights, lang)}
                </p>
                <ul className="space-y-2 text-[14px] leading-[1.65] text-neutral-700 dark:text-neutral-300">
                  {activeProject.highlights[lang].map((point, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 dark:bg-neutral-900 px-3 py-1 text-[12px] font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-neutral-100 dark:border-neutral-800 pt-5">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-neutral-950 dark:bg-white px-5 py-2 text-[13px] font-medium text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                  >
                    {t(UI_COPY.projects.liveDemo, lang)} ↗
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 px-5 py-2 text-[13px] font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}
                {!activeProject.liveUrl && !activeProject.repoUrl && activeProject.note && (
                  <span className="text-[13px] text-neutral-400 dark:text-neutral-500">
                    {t(activeProject.note, lang)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
