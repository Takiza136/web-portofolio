"use client";
import { useState } from "react";
import { PROJECTS } from "../data/portfolio";
import {
  SketchProjectDeslop,
  SketchProjectLab,
  SketchProjectPaddy,
  SketchProjectVillage,
  SketchWindowIcon,
} from "./NotionSketches";

function ProjectIllustration({ id }: { id: string }) {
  const cls = "h-[68px] w-auto text-neutral-900 dark:text-neutral-100 transition-transform duration-300 group-hover:-translate-y-0.5";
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

type FilterTab = "all" | "live" | "coursework";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<FilterTab>("all");

  const visibleProjects = PROJECTS.filter((p) => {
    if (filter === "live") return Boolean(p.liveUrl);
    if (filter === "coursework") return !p.liveUrl;
    return true;
  });

  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-18 border-t border-neutral-100 dark:border-neutral-900">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-3 reveal">
        <div>
          <p className="text-[12.5px] font-medium text-neutral-400 dark:text-neutral-500">
            Selected Work
          </p>
          <h2 className="mt-1 inline-flex items-center gap-2.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
            <span>Projects</span>
            <SketchWindowIcon className="h-5 w-6 text-neutral-400 dark:text-neutral-500" />
          </h2>
        </div>

        {/* Clean Mobbin underline filter tabs */}
        <div className="flex items-center gap-5 text-[13.5px]">
          {(
            [
              { id: "all", label: `All (${PROJECTS.length})` },
              { id: "live", label: "Live Demos" },
              { id: "coursework", label: "Explorations" },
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
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-900/40 dark:hover:border-neutral-500 hover:shadow-[4px_4px_0_0_rgba(23,23,23,0.08)] dark:hover:shadow-[4px_4px_0_0_rgba(255,255,255,0.08)]"
          >
            {/* Notion-style monochrome sketch header strip */}
            <div className="bg-sketch-dots flex items-center justify-center border-b border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-neutral-900/50 py-5 px-6">
              <ProjectIllustration id={project.id} />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2 text-[12px] text-neutral-400 dark:text-neutral-500">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.65] text-neutral-600 dark:text-neutral-400">
                  {project.description}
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

              <div className="mt-6 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-4 text-[13px]">
                {project.liveUrl || project.repoUrl ? (
                  <div className="flex items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-neutral-950 dark:text-white hover:underline underline-offset-4"
                      >
                        Live demo ↗
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                      >
                        Source code ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
                    {project.note || "Private build"}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
