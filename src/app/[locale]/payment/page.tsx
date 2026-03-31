import type { Locale } from "@uztour/config";
import { formatMoney, getLocalizedValue } from "@uztour/utils";

import { PaymentForm } from "@/components/payment-form";
import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export default async function PaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const query = await searchParams;
  const tourSlug =
    typeof query.tourSlug === "string" ? query.tourSlug : undefined;
  const [data, content] = await Promise.all([
    apiGet<any>(
      `/public/payment-page?locale=${locale}${tourSlug ? `&tourSlug=${tourSlug}` : ""}`,
      { cache: "no-store" },
    ),
    getPublicContent(locale),
  ]);

  return (
    <div className="container-shell section-space grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="eyebrow">{t(content, "payment_eyebrow")}</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">
          {data.content.heading}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          {data.content.subheading}
        </p>

        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
          <h2 className="font-serif text-2xl text-ink">
            {t(content, "payment_selected_service_title")}
          </h2>
          {data.tour ? (
            <div className="mt-6 grid gap-6 md:grid-cols-[10rem_1fr]">
              <img
                src={data.tour.coverImageUrl}
                alt={getLocalizedValue(data.tour.titleByLocale, locale)}
                className="h-40 w-full rounded-[1.5rem] object-cover"
              />
              <div>
                <h3 className="font-serif text-2xl text-ink">
                  {getLocalizedValue(data.tour.titleByLocale, locale)}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {getLocalizedValue(
                    data.tour.shortDescriptionByLocale,
                    locale,
                  )}
                </p>
                <p className="mt-4 text-sm text-slate-500">
                  {formatMoney(
                    data.tour.priceMinor,
                    data.tour.currency,
                    locale,
                  )}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-slate-600">
              {t(content, "payment_standalone_notice")}
            </p>
          )}
        </div>

        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
          <h2 className="font-serif text-2xl text-ink">
            {data.content.providerSectionTitle}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {data.providers.map((provider: any) => (
              <div
                key={provider.providerKey}
                className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
              >
                <img
                  src={provider.logoUrl}
                  alt={provider.displayName}
                  className="h-8 w-16 object-contain"
                />
                <span>{provider.displayName}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              <img
                src="/providers/visa.svg"
                alt="Visa"
                className="h-8 w-16 object-contain"
              />
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              <img
                src="/providers/mastercard.svg"
                alt="Mastercard"
                className="h-8 w-16 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
        <div className="grid gap-4">
          <div className="rounded-[1.5rem] bg-ivory p-5 text-sm leading-7 text-slate-600">
            <p>
              {t(content, "payment_minimum_label")}:{" "}
              {formatMoney(
                data.settings.minAmountMinor,
                data.tour?.currency ?? "UZS",
                locale,
              )}
            </p>
            <p>
              {t(content, "payment_maximum_label")}:{" "}
              {formatMoney(
                data.settings.maxAmountMinor,
                data.tour?.currency ?? "UZS",
                locale,
              )}
            </p>
            <ul className="mt-4 list-disc pl-5">
              {data.content.disclosureBlocks.map((block: string) => (
                <li key={block}>{block}</li>
              ))}
            </ul>
          </div>

          <div className="text-xs text-slate-500">
            <p>
              <a href={`/${locale}/terms`} className="underline">
                {t(content, "payment_terms_label")}
              </a>{" "}
              ·{" "}
              <a href={`/${locale}/privacy`} className="underline">
                {t(content, "payment_privacy_label")}
              </a>{" "}
              ·{" "}
              <a
                href={`/${locale}/payment-refund-policy`}
                className="underline"
              >
                {t(content, "payment_refund_label")}
              </a>
            </p>
          </div>

          <PaymentForm
            locale={locale}
            tourSlug={tourSlug}
            defaultAmountMinor={
              data.tour?.priceMinor ?? data.settings.minAmountMinor
            }
            minAmountMinor={data.settings.minAmountMinor}
            maxAmountMinor={data.settings.maxAmountMinor}
            currency={data.tour?.currency ?? "UZS"}
            checkboxText={data.content.checkboxText}
            policyVersionRefs={data.policyVersionRefs}
            content={content}
          />
        </div>
      </div>
    </div>
  );
}
