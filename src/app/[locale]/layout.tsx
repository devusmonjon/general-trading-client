import type { Locale } from "@uztour/config";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { apiGet } from "@/lib/api";
import { getPublicContent } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const [content, contact] = await Promise.all([
    getPublicContent(locale),
    apiGet<any>("/public/contact-settings", { next: { revalidate: 60 } }).catch(
      () => null,
    ),
  ]);

  return (
    <>
      <SiteHeader locale={locale} content={content} />
      <main>{children}</main>
      <SiteFooter locale={locale} content={content} contact={contact} />
    </>
  );
}
