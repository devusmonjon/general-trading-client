import type { Locale } from "@uztour/config";
import { getLocalizedValue } from "@uztour/utils";

import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const [items, content] = await Promise.all([
    apiGet<any[]>(`/public/gallery`, {
      next: { revalidate: 120 },
    }),
    getPublicContent(locale),
  ]);

  return (
    <div className="container-shell section-space">
      <p className="eyebrow">{t(content, "gallery_eyebrow")}</p>
      <h1 className="mt-3 font-serif text-5xl text-ink">
        {t(content, "gallery_title")}
      </h1>
      <div className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3">
        {items.map((item) => (
          <figure
            key={item._id}
            className="mb-6 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-card"
          >
            <img
              src={item.imageUrl}
              alt={getLocalizedValue(item.altByLocale, locale)}
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="p-4 text-sm text-slate-600">
              {getLocalizedValue(item.captionByLocale, locale)}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
