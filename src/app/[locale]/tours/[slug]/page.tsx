import type { Locale } from "@uztour/config";
import { formatMoney, getLocalizedValue } from "@uztour/utils";

import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const [tour, content] = await Promise.all([
    apiGet<any>(`/public/tours/${slug}?locale=${locale}`, {
      next: { revalidate: 120 },
    }),
    getPublicContent(locale),
  ]);

  return (
    <div>
      <section className="relative h-[70vh] overflow-hidden bg-ink text-white">
        <img
          src={tour.coverImageUrl}
          alt={getLocalizedValue(tour.titleByLocale, locale)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container-shell relative flex h-full items-end pb-16">
          <div className="max-w-3xl">
            <p className="eyebrow text-sand">
              {t(content, "tour_detail_signature_eyebrow")}
            </p>
            <h1 className="mt-4 font-serif text-6xl leading-tight">
              {getLocalizedValue(tour.titleByLocale, locale)}
            </h1>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-lg leading-8 text-slate-600">
              {getLocalizedValue(tour.shortDescriptionByLocale, locale)}
            </p>
            <div
              className="prose-rich mt-10"
              dangerouslySetInnerHTML={{
                __html: getLocalizedValue(tour.fullDescriptionByLocale, locale),
              }}
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {tour.galleryImageUrls.map((image: string) => (
                <img
                  key={image}
                  src={image}
                  alt="Tour gallery"
                  className="h-72 w-full rounded-[1.5rem] object-cover"
                />
              ))}
            </div>
          </div>
          <aside className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-card">
            <div className="space-y-3 border-b border-slate-200 pb-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                {t(content, "tour_detail_summary_title")}
              </p>
              <p className="font-serif text-4xl text-ink">
                {formatMoney(tour.priceMinor, tour.currency, locale)}
              </p>
              <p className="text-sm text-slate-500">
                {tour.durationDays} {t(content, "tour_card_days_suffix")}
              </p>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
              <p>{t(content, "tour_detail_sidebar_note")}</p>
              <a
                href={`/${locale}/payment?tourSlug=${tour.slugByLocale[locale]}`}
                className="inline-flex rounded-full bg-ink px-5 py-3 text-white"
              >
                {t(content, "tour_card_pay_label")}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
