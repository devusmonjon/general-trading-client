import type { Locale } from "@uztour/config";

import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";
export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PaymentSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const query = await searchParams;
  const reference = typeof query.reference === "string" ? query.reference : "";
  const content = await getPublicContent(locale);

  return (
    <div className="container-shell section-space max-w-3xl">
      <div className="rounded-[2rem] border border-emerald-200 bg-white p-10 shadow-card">
        <p className="eyebrow">{t(content, "payment_success_eyebrow")}</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">
          {t(content, "payment_success_title")}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {t(content, "payment_success_reference_label")}:{" "}
          {reference || t(content, "payment_success_pending_reference")}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`/${locale}/payment`}
            className="rounded-full bg-ink px-5 py-3 text-white"
          >
            {t(content, "payment_success_back_label")}
          </a>
          <a
            href={`/${locale}/contact`}
            className="rounded-full border border-slate-300 px-5 py-3"
          >
            {t(content, "payment_contact_support")}
          </a>
        </div>
      </div>
    </div>
  );
}
