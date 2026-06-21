"use client";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SkillsCanvas from "./components/SkillsCanvas";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsGrid from "./components/ProjectsGrid";
import ContactSection from "./components/ContactSection";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Optional: stop observing once visible
            observer.unobserve(entry.target);
          }
        });
      },
      // Lower threshold and positive root margin makes it trigger earlier
      { threshold: 0.05, rootMargin: "50px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    // Fallback: Jika observer gagal mendeteksi karena suatu alasan,
    // paksa semua elemen untuk muncul setelah 1 detik.
    const fallbackTimeout = setTimeout(() => {
      const hiddenElements = document.querySelectorAll(".reveal:not(.visible)");
      hiddenElements.forEach((el) => el.classList.add("visible"));
    }, 1000);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimeout);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white selection:bg-blue-50 selection:text-blue-600 bg-grid">
      <Navbar />
      
      {/* Subtle Divider 1 */}
      <div className="w-full h-px bg-slate-50/50" />
      
      <HeroSection />
      
      {/* Interactive Area */}
      <SkillsCanvas />
      
      {/* Subtle Divider 2 */}
      <div className="w-full h-px bg-slate-50/50" />
      
      <ProjectsGrid />
      
      {/* Subtle Divider 3 */}
      <div className="w-full h-px bg-slate-50/50" />
      
      <ExperienceSection />
      
      <AboutSection />
      
      {/* Subtle Divider 4 */}
      <div className="w-full h-px bg-slate-50/80" />
      
      <ContactSection />

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 px-6 flex justify-center">
        <div className="max-w-5xl w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © 2025 — Designed & built with Next.js
          </p>
          <div className="flex gap-6">
            {[
              { label: "GitHub", href: "https://github.com" },
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "Email", href: "mailto:lorem@ipsum.dev" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-gray-400 hover:text-gray-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
