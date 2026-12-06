"use client";
import { useEffect } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import IntroReveal from "./components/IntroReveal";
import ScrollChrome from "./components/ScrollChrome";
import HeroSection from "./components/HeroSection";
import SkillsCanvas from "./components/SkillsCanvas";
import ProjectsGrid from "./components/ProjectsGrid";
import ExperienceSection from "./components/ExperienceSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import { PROFILE } from "./data/portfolio";

export default function Home() {
  useEffect(() => {
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -56px 0px" }
    );

    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Also observe elements mounted dynamically when switching project/experience filter tabs
    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <LanguageProvider>
      <main className="min-h-screen bg-white text-neutral-950 dark:bg-[#0A0A0A] dark:text-neutral-100">
        <IntroReveal />
        <ScrollChrome />
        <Navbar />
        <HeroSection />
        <SkillsCanvas />
        <ProjectsGrid />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />

        <footer className="border-t border-neutral-100 dark:border-neutral-900">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
            <p className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
              © 2026 {PROFILE.name}
            </p>
            <div className="flex items-center gap-6 text-[12.5px] text-neutral-400 dark:text-neutral-500">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </main>
    </LanguageProvider>
  );
}
