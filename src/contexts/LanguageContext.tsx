"use client";

import { createContext, useContext, ReactNode } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export type Language = "en" | "fr" | "es" | "de" | "pt" | "ar" | "zh" | "ja" | "ru" | "hi";

export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
];

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useLocale() as Language;
  const router = useRouter();
  const pathname = usePathname();

  const setLanguage = (lang: Language) => {
    localStorage.setItem("preferred-language", lang);
    
    const segments = pathname.split("/");
    segments[1] = lang;
    const newPath = segments.join("/");
    
    router.push(newPath);
  };

  return (
    <LanguageContext.Provider value={{ language: locale, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
