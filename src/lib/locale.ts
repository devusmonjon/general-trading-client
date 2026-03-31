import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "@uztour/config";

export function normalizeLocale(locale: string): Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(locale)
    ? (locale as Locale)
    : DEFAULT_LOCALE;
}
