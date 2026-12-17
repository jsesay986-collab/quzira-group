"use client";

import { useState, useEffect } from "react";
import { tryUseLanguage, languages, Language } from "@/contexts/LanguageContext";

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const langContext = tryUseLanguage();
    if (langContext) {
      setLanguage(langContext.language);
    } else {
      const saved = localStorage.getItem("preferred-language") as Language;
      if (saved && languages.find((l) => l.code === saved)) {
        setLanguage(saved);
      }
    }
  }, []);

  const currentLanguage = languages.find((l) => l.code === language);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    const langContext = tryUseLanguage();
    if (langContext) {
      langContext.setLanguage(lang);
    } else {
      localStorage.setItem("preferred-language", lang);
    }
    setIsOpen(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-silver-100"
      >
        <span className="text-lg">{getFlag(language)}</span>
        <span className="hidden sm:inline">{currentLanguage?.nativeName || currentLanguage?.name}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 4.5 6 8.5l4-4" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-lg border border-silver-200 bg-white py-2 shadow-lg">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleLanguageChange(lang.code)}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-silver-50 ${
                  language === lang.code ? "bg-silver-100 font-semibold" : ""
                }`}
              >
                <span className="text-lg">{getFlag(lang.code)}</span>
                <span>{lang.nativeName || lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function getFlag(code: string): string {
  const flags: Record<string, string> = {
    en: "🇬🇧",
    fr: "🇫🇷",
    es: "🇪🇸",
    de: "🇩🇪",
    pt: "🇵🇹",
    ar: "🇸🇦",
    zh: "🇨🇳",
    ja: "🇯🇵",
    ru: "🇷🇺",
    hi: "🇮🇳",
  };
  return flags[code] || "🌐";
}
