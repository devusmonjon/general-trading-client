import type { Locale } from "@uztour/config";

import { apiGet } from "./api";

export type PublicContentMap = Record<string, string>;

export async function getPublicContent(locale: Locale) {
  return apiGet<PublicContentMap>(`/public/content?locale=${locale}`, {
    next: { revalidate: 60 },
  });
}

export function t(
  content: PublicContentMap,
  key: string,
  fallback = "",
): string {
  return content[key] ?? fallback;
}
