import type { Locale } from "@uztour/config";
import { getLocalizedValue } from "@uztour/utils";

import { HeroSlider } from "@/components/hero-slider";
import { TourCard } from "@/components/tour-card";
import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

type HomeResponse = {
  heroSlides: Array<any>;
  sections: Array<any>;
  featuredTours: Array<any>;
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const [home, content] = await Promise.all([
    apiGet<HomeResponse>(`/public/home?locale=${locale}`, {
      next: { revalidate: 120 },
    }),
    getPublicContent(locale),
  ]);
  const featuredSection = home.sections.find(
    (section) => section.sectionType === "featuredTours",
  );
  const dynamicSections = home.sections.filter(
    (section) => section.sectionType !== "featuredTours",
  );

  return (
    <>
      <HeroSlider locale={locale} slides={home.heroSlides} content={content} />

      <section className="section-space">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t(content, "home_featured_eyebrow")}</p>
              <h2 className="mt-3 font-serif text-4xl text-ink">
                {featuredSection
                  ? getLocalizedValue(featuredSection.payload.heading, locale)
                  : t(content, "home_featured_title")}
              </h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {home.featuredTours.map((tour) => (
              <TourCard
                key={tour._id}
                tour={tour}
                locale={locale}
                content={content}
              />
            ))}
          </div>
        </div>
      </section>

      {dynamicSections.map((section) => (
        <section
          key={section._id}
          className="section-space border-t border-slate-200/60 bg-white/60"
        >
          <div className="container-shell">
            <p className="eyebrow">{section.sectionType}</p>
            <h2 className="mt-3 font-serif text-4xl text-ink">
              {getLocalizedValue(
                section.payload.heading ?? { ru: "", en: "", uz: "" },
                locale,
              )}
            </h2>
            {section.payload.description ? (
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                {getLocalizedValue(section.payload.description, locale)}
              </p>
            ) : null}
            {Array.isArray(section.payload.items) ? (
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {section.payload.items.map(
                  (item: Record<string, string>, index: number) => (
                    <div
                      key={index}
                      className="rounded-[1.5rem] border border-slate-200 bg-ivory p-6 shadow-card"
                    >
                      <p className="text-base leading-7 text-slate-700">
                        {item[locale]}
                      </p>
                    </div>
                  ),
                )}
              </div>
            ) : null}
          </div>
        </section>
      ))}
    </>
  );
}
