import Link from "next/link";

import { formatMoney } from "@uztour/utils";
import type { Locale } from "@uztour/config";

import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

type Tour = {
  coverImageUrl: string;
  titleByLocale: Record<string, string>;
  shortDescriptionByLocale: Record<string, string>;
  slugByLocale: Record<string, string>;
  durationDays: number;
  priceMinor: number;
  currency: string;
};

export function TourCard({
  tour,
  locale,
  content,
}: {
  tour: Tour;
  locale: Locale;
  content: PublicContentMap;
}) {
  const title =
    tour.titleByLocale[locale] ??
    tour.titleByLocale.ru ??
    tour.titleByLocale.en ??
    "";
  const description =
    tour.shortDescriptionByLocale[locale] ??
    tour.shortDescriptionByLocale.ru ??
    tour.shortDescriptionByLocale.en ??
    "";
  const slug =
    tour.slugByLocale[locale] ??
    tour.slugByLocale.ru ??
    tour.slugByLocale.en ??
    "";

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="overflow-hidden">
        <img
          src={tour.coverImageUrl}
          alt={title}
          className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            {tour.durationDays} {t(content, "tour_card_days_suffix")}
          </span>
          <span>{formatMoney(tour.priceMinor, tour.currency, locale)}</span>
        </div>
        <h3 className="font-serif text-2xl text-ink">{title}</h3>
        <p className="line-clamp-3 text-sm leading-7 text-slate-600">
          {description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <Link
            href={`/${locale}/tours/${slug}`}
            className="text-sm font-medium text-ink"
          >
            {t(content, "tour_card_discover_label")}
          </Link>
          <Link
            href={`/${locale}/payment?tourSlug=${slug}`}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm"
          >
            {t(content, "tour_card_pay_label")}
          </Link>
        </div>
      </div>
    </article>
  );
}
