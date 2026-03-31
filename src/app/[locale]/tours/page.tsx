import type { Locale } from "@uztour/config";

import { TourCard } from "@/components/tour-card";
import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function ToursPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const query = await searchParams;
  const search = typeof query.search === "string" ? query.search : "";
  const destination =
    typeof query.destination === "string" ? query.destination : "";
  const category = typeof query.category === "string" ? query.category : "";
  const [data, content] = await Promise.all([
    apiGet<{ items: any[] }>(
      `/public/tours?locale=${locale}&search=${encodeURIComponent(search)}&destination=${destination}&category=${category}`,
      {
        cache: "no-store",
      },
    ),
    getPublicContent(locale),
  ]);

  return (
    <div className="container-shell section-space">
      <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
        <aside className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-card">
          <p className="eyebrow">{t(content, "tours_filters_eyebrow")}</p>
          <form className="mt-6 grid gap-4">
            <input
              name="search"
              defaultValue={search}
              placeholder={t(content, "tours_search_placeholder")}
              className="rounded-full border border-slate-300 px-4 py-3 outline-none"
            />
            <input
              name="destination"
              defaultValue={destination}
              placeholder={t(content, "tours_destination_placeholder")}
              className="rounded-full border border-slate-300 px-4 py-3 outline-none"
            />
            <input
              name="category"
              defaultValue={category}
              placeholder={t(content, "tours_category_placeholder")}
              className="rounded-full border border-slate-300 px-4 py-3 outline-none"
            />
            <button className="rounded-full bg-ink px-4 py-3 text-sm font-medium text-white">
              {t(content, "tours_apply_filters")}
            </button>
          </form>
        </aside>
        <div>
          <p className="eyebrow">{t(content, "tours_page_eyebrow")}</p>
          <h1 className="mt-3 font-serif text-5xl text-ink">
            {t(content, "tours_page_title")}
          </h1>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {data.items.map((tour) => (
              <TourCard
                key={tour._id}
                tour={tour}
                locale={locale}
                content={content}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
