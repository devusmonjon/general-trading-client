import Link from "next/link";

import type { Locale } from "@uztour/config";

import { localeHref } from "@/lib/api";
import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

export function SiteFooter({
  locale,
  content,
  contact,
}: {
  locale: Locale;
  content: PublicContentMap;
  contact?: { supportEmail?: string; phone?: string } | null;
}) {
  return (
    <footer className="border-t border-slate-200 bg-[#0f1f31] text-slate-200">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">{t(content, "site_brand")}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
            {t(content, "footer_description")}
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-amber">
            {t(content, "footer_legal_title")}
          </p>
          <div className="mt-4 grid gap-3 text-sm">
            <Link href={localeHref(locale, "/terms")}>
              {t(content, "payment_terms_label")}
            </Link>
            <Link href={localeHref(locale, "/privacy")}>
              {t(content, "payment_privacy_label")}
            </Link>
            <Link href={localeHref(locale, "/payment-refund-policy")}>
              {t(content, "payment_refund_label")}
            </Link>
            <Link href={localeHref(locale, "/payment-compliance")}>
              {t(content, "footer_compliance_label")}
            </Link>
            <Link href={localeHref(locale, "/supported-countries")}>
              {t(content, "footer_countries_label")}
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-amber">
            {t(content, "footer_support_title")}
          </p>
          <div className="mt-4 grid gap-3 text-sm">
            <Link href={localeHref(locale, "/contact")}>
              {t(content, "footer_support_link")}
            </Link>
            <Link href={localeHref(locale, "/payment")}>
              {t(content, "footer_payment_page_label")}
            </Link>
            {contact?.supportEmail ? (
              <a href={`mailto:${contact.supportEmail}`}>
                {contact.supportEmail}
              </a>
            ) : null}
            {contact?.phone ? (
              <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
