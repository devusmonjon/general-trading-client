import Link from "next/link";

import { getLocalizedValue } from "@uztour/utils";
import type { Locale } from "@uztour/config";

import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

type HeroSlide = {
  _id: string;
  templateType: string;
  backgroundImageUrl: string;
  foregroundImageUrl?: string;
  overlayIntensity: number;
  contentByLocale: Record<
    string,
    {
      title: string;
      subtitle: string;
      badge: string;
      ctaLabel: string;
      ctaUrl: string;
    }
  >;
};

export function HeroSlider({
  locale,
  slides,
  content,
}: {
  locale: Locale;
  slides: HeroSlide[];
  content: PublicContentMap;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="relative min-h-[78vh]">
        {slides.slice(0, 1).map((slide) => {
          const copy =
            slide.contentByLocale[locale] ??
            slide.contentByLocale.ru ??
            slide.contentByLocale.en;

          if (!copy) {
            return null;
          }

          const safeCopy = copy;

          return (
            <div key={slide._id} className="relative min-h-[78vh]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.backgroundImageUrl})` }}
              />
              <div
                className="absolute inset-0 bg-black"
                style={{ opacity: slide.overlayIntensity }}
              />
              <div className="container-shell relative grid min-h-[78vh] items-end gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div className="max-w-3xl pb-8 lg:pb-0">
                  <p className="eyebrow text-sand">{safeCopy.badge}</p>
                  <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
                    {safeCopy.title}
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100/85">
                    {safeCopy.subtitle}
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <Link
                      href={safeCopy.ctaUrl}
                      className="rounded-full bg-sand px-6 py-3 text-sm font-medium text-ink shadow-card"
                    >
                      {safeCopy.ctaLabel}
                    </Link>
                    <Link
                      href={`/${locale}/payment`}
                      className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white"
                    >
                      {t(content, "payment_form_submit_label")}
                    </Link>
                  </div>
                </div>
                {slide.foregroundImageUrl ? (
                  <div className="hidden lg:block">
                    <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 shadow-card backdrop-blur-sm">
                      <img
                        src={slide.foregroundImageUrl}
                        alt={getLocalizedValue(
                          { uz: "", ru: "", en: "" },
                          locale,
                        )}
                        className="h-[32rem] w-full object-cover"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
