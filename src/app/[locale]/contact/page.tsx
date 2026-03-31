import type { Locale } from "@uztour/config";
import { getLocalizedValue } from "@uztour/utils";

import { apiGet } from "@/lib/api";
import { getPublicContent, t } from "@/lib/content";
import { normalizeLocale } from "@/lib/locale";

const runtime = globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const [settings, content] = await Promise.all([
    apiGet<any>("/public/contact-settings", {
      next: { revalidate: 120 },
    }),
    getPublicContent(locale),
  ]);

  return (
    <div className="container-shell section-space grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
        <p className="eyebrow">{t(content, "contact_eyebrow")}</p>
        <h1 className="mt-4 font-serif text-4xl text-ink">
          {t(content, "contact_title")}
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          {getLocalizedValue(settings.introByLocale, locale)}
        </p>
        <div className="mt-8 space-y-3 text-sm text-slate-700">
          <p>{settings.supportEmail}</p>
          <p>{settings.phone}</p>
          <p>{getLocalizedValue(settings.addressByLocale, locale)}</p>
        </div>
      </div>
      <form
        action={`${runtime.process?.env?.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api"}/public/contact-submissions`}
        method="post"
        className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card"
      >
        <input type="hidden" name="locale" value={locale} />
        <input
          name="name"
          placeholder={t(content, "contact_form_name_placeholder")}
          className="rounded-full border border-slate-300 px-4 py-3"
        />
        <input
          name="email"
          placeholder={t(content, "contact_form_email_placeholder")}
          className="rounded-full border border-slate-300 px-4 py-3"
        />
        <input
          name="phone"
          placeholder={t(content, "contact_form_phone_placeholder")}
          className="rounded-full border border-slate-300 px-4 py-3"
        />
        <textarea
          name="message"
          placeholder={t(content, "contact_form_message_placeholder")}
          className="min-h-40 rounded-[1.5rem] border border-slate-300 px-4 py-3"
        />
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
          <input
            type="checkbox"
            name="consentAccepted"
            value="true"
            className="mt-1"
          />
          <span>{getLocalizedValue(settings.consentTextByLocale, locale)}</span>
        </label>
        <button className="rounded-full bg-ink px-5 py-3 text-white">
          {t(content, "contact_form_submit")}
        </button>
      </form>
    </div>
  );
}
