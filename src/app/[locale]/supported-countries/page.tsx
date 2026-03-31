import type { Locale } from "@uztour/config";
import { LegalPage } from "@/components/legal-page";
import { apiGet } from "@/lib/api";
import { getPublicContent } from "@/lib/content";

export default async function SupportedCountriesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const [doc, content] = await Promise.all([
    apiGet<any>(`/public/legal/supported-countries?locale=${locale}`, {
      next: { revalidate: 60 },
    }),
    getPublicContent(locale),
  ]);
  return <LegalPage locale={locale} doc={doc} content={content} />;
}
