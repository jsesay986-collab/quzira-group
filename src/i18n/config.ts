export const locales = ["en", "fr", "es", "de", "pt", "ar", "zh", "ja", "ru", "hi"] as const;
export const defaultLocale = "en" as const;

export type Locale = (typeof locales)[number];
