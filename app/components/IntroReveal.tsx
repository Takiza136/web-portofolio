"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE } from "../data/portfolio";

export default function IntroReveal() {
  const { lang } = useLanguage();
  const [phase, setPhase] = useState<"show" | "leaving" | "done">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const immediate = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(immediate);
    }

    const leaveTimer = setTimeout(() => setPhase("leaving"), 1200);
    const doneTimer = setTimeout(() => setPhase("done"), 1560);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("done");
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (phase === "done") return null;

  const greeting = lang === "id" ? "Selamat datang" : "Welcome";

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-white dark:bg-[#0A0A0A] cursor-pointer transition-all duration-350 ease-out ${
        phase === "leaving"
          ? "opacity-0 -translate-y-2 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-4 text-neutral-950 dark:text-white">
        {/* Authentic kanji stroke order: left -> top+right -> inner T -> close bottom */}
        <svg viewBox="0 0 32 32" fill="none" className="h-14 w-14">
          <path
            pathLength={1}
            d="M5.5 5.8 C5.3 13 5.4 20 5.6 27.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ animationDelay: "0ms" }}
          />
          <path
            pathLength={1}
            d="M5.5 6.4 C12.5 5.8 19.5 5.7 26.2 6.2 C26.4 13.2 26.3 20.2 26.1 27.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ animationDelay: "110ms", animationDuration: "0.34s" }}
          />
          <path
            pathLength={1}
            d="M10.4 11.8 C14 11.4 18 11.4 21.6 11.7"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ animationDelay: "260ms", animationDuration: "0.22s" }}
          />
          <path
            pathLength={1}
            d="M16 11.6 C15.9 15.2 15.9 18.8 16 21.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ animationDelay: "340ms", animationDuration: "0.22s" }}
          />
          <path
            pathLength={1}
            d="M5.6 25.4 C12.5 25.8 19.5 25.7 26.1 25.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ animationDelay: "430ms", animationDuration: "0.24s" }}
          />
        </svg>

        <div className="intro-wordmark flex flex-col items-center text-center">
          <div className="relative inline-flex flex-col items-center">
            <span
              style={{ fontFamily: "var(--font-sketch), cursive" }}
              className="text-[38px] leading-none font-medium tracking-[-0.01em] text-neutral-950 dark:text-white -rotate-2 select-none"
            >
              {greeting}
            </span>
            {/* Curved hand-drawn ink swash underline */}
            <svg
              viewBox="0 0 140 14"
              fill="none"
              className="-mt-0.5 h-3.5 w-32 text-neutral-900 dark:text-neutral-100"
            >
              <path
                pathLength={1}
                d="M12 10.5 C46 3.5 94 2.5 128 7.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="intro-stroke"
                style={{ animationDelay: "460ms", animationDuration: "0.34s" }}
              />
            </svg>
          </div>
          <span className="mt-2 text-[12px] tracking-[0.08em] text-neutral-400 dark:text-neutral-500">
            {PROFILE.handle.toLowerCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
