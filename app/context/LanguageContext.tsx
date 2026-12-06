"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "id";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("webporto-lang");
      if (saved === "id" || saved === "en") {
        // Defer via microtask to keep React 19 lint clean
        queueMicrotask(() => {
          setLangState(saved);
          document.documentElement.lang = saved;
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("webporto-lang", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "id" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
