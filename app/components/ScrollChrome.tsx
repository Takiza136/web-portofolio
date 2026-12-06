"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { UI_COPY, t } from "../data/portfolio";

export default function ScrollChrome() {
  const { lang } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(ratio * 100);
      setShowTop(window.scrollY > window.innerHeight * 0.65);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Top 2px hairline scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-neutral-950 dark:bg-white transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Back-to-Top button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t(UI_COPY.backToTop, lang)}
        title={t(UI_COPY.backToTop, lang)}
        className={`fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#141414]/95 text-neutral-800 dark:text-neutral-200 shadow-sm backdrop-blur-sm hover:border-neutral-900 dark:hover:border-neutral-400 hover:-translate-y-0.5 transition-all cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
