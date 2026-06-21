"use client";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "ANDROID TOOLKIT",
    description: "A comprehensive utility suite for Android developers to streamline debugging and resource management.",
    tech: "Android Studio",
    tags: ["Kotlin", "Jetpack Compose", "Material Design"],
    link: "#",
  },
  {
    id: 2,
    title: "WORKFLOW AUTOMATION (N8N)",
    description: "Complex multi-stage automation workflows integrated with various APIs and custom webhooks.",
    tech: "N8N",
    tags: ["n8n", "Node.js", "API Integration"],
    link: "#",
  },
  {
    id: 3,
    title: "BACKEND EXPLORATIONS (Laravel)",
    description: "Scalable backend architectural patterns focusing on performance and security in PHP ecosytem.",
    tech: "Laravel",
    tags: ["PHP", "PostgreSQL", "Redis"],
    link: "#",
  },
];

const techColors: Record<string, string> = {
  "Android Studio": "bg-green-50 text-green-700",
  N8N: "bg-orange-50 text-orange-700",
  Laravel: "bg-red-50 text-red-700",
  "Case Study": "bg-blue-50 text-blue-700",
};

export default function ProjectsGrid() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="work" className="w-full py-24 px-8 bg-white flex justify-center border-t border-slate-50">
      <div className="max-w-5xl w-full">
        <p className="text-[13px] tracking-[0.3em] uppercase text-blue-800 mb-12 reveal font-medium">
          Selected Work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative group border border-slate-800 rounded-3xl p-10 bg-slate-900 transition-all duration-700 cursor-pointer overflow-hidden"
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Subtle Ambient Light (Hover Effect) */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700" />
              
              {/* Tech badge */}
              <span
                className="inline-block text-[9px] font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-8 bg-slate-800 text-slate-400 border border-slate-700/50"
              >
                {project.tech}
              </span>

              {/* Title */}
              <h3 className="text-xl font-light text-white mb-4 leading-tight tracking-tight">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed mb-10 font-light opacity-80">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-10">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] text-slate-500 border border-slate-800 rounded-lg px-2 py-1 font-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              <div
                className="pt-6 border-t border-slate-800/50 flex items-center justify-between"
              >
                <a
                  href={project.link}
                  className="flex items-center gap-2 text-[10px] font-light tracking-[0.2em] text-white opacity-60 group-hover:opacity-100 transition-opacity"
                >
                  VIEW CASE STUDY
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                   </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
