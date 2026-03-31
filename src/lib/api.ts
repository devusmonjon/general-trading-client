import { DEFAULT_LOCALE, type Locale } from "@uztour/config";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

type NextApiGetOptions = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export async function apiGet<T>(
  path: string,
  options?: NextApiGetOptions,
): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, options as RequestInit);

  if (!response.ok) {
    throw new Error(`API request failed for ${path}`);
  }

  return response.json() as Promise<T>;
}

export function localeHref(locale: Locale = DEFAULT_LOCALE, path = ""): string {
  return `/${locale}${path}`;
}
