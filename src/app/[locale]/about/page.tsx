import type { Locale } from "@uztour/config";
import { getLocalizedValue } from "@uztour/utils";

import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const [page, content] = await Promise.all([
    apiGet<any>("/public/pages/about", {
      next: { revalidate: 120 },
    }),
    getPublicContent(locale),
  ]);

  return (
    <div className="container-shell section-space grid gap-12 lg:grid-cols-[1fr_0.9fr]">
      <div>
        <p className="eyebrow">{t(content, "about_eyebrow")}</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">
          {getLocalizedValue(page.titleByLocale, locale)}
        </h1>
        <div
          className="prose-rich mt-8"
          dangerouslySetInnerHTML={{
            __html: getLocalizedValue(page.bodyByLocale, locale),
          }}
        />
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-card">
        <img
          src={page.supportingImageUrls[0]}
          alt={getLocalizedValue(page.titleByLocale, locale)}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
