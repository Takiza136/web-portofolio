"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE, UI_COPY, t } from "../data/portfolio";
import { TakizaLogo } from "./NotionSketches";

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[data-nav-id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.navId || "";
            setActiveSection(id === "hero" ? "" : id);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("webporto-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  const navItems = [
    { id: "work", label: t(UI_COPY.nav.work, lang), href: "#work" },
    { id: "experience", label: t(UI_COPY.nav.experience, lang), href: "#experience" },
    { id: "about", label: t(UI_COPY.nav.about, lang), href: "#about" },
    { id: "contact", label: t(UI_COPY.nav.contact, lang), href: "#contact" },
  ];

  const activeLabel = navItems.find((n) => n.id === activeSection)?.label || "";

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-900">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-[15.5px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white group"
          >
            <TakizaLogo className="h-7 w-7 text-neutral-950 dark:text-white transition-transform duration-300 group-hover:scale-105" />
            <span>{PROFILE.handle.toLowerCase()}</span>
          </Link>
          {activeLabel && (
            <span className="hidden md:inline-block truncate text-[12.5px] text-neutral-400 dark:text-neutral-500">
              / {activeLabel.toLowerCase()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3.5 sm:gap-6">
          <div className="hidden sm:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`text-[13.5px] transition-colors ${
                    isActive
                      ? "font-medium text-neutral-950 dark:text-white"
                      : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Bilingual ID / EN toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-900 p-0.5 text-[11.5px] font-medium"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-full px-2 py-0.5 transition-colors cursor-pointer ${
                lang === "id"
                  ? "bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white shadow-2xs"
                  : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2 py-0.5 transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white shadow-2xs"
                  : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-900 px-3.5 py-1.5 text-[12.5px] font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            <svg
              className="hidden dark:block"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="block dark:hidden"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
