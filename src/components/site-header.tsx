import Link from "next/link";

import type { Locale } from "@uztour/config";

import { localeHref } from "@/lib/api";
import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

export function SiteHeader({
  locale,
  content,
}: {
  locale: Locale;
  content: PublicContentMap;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-ivory/95 backdrop-blur">
      <div className="container-shell flex items-center justify-between py-4">
        <Link
          href={localeHref(locale)}
          className="font-serif text-2xl tracking-wide text-ink"
        >
          {t(content, "site_brand")}
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-700 md:flex">
          <Link href={localeHref(locale, "/tours")}>
            {t(content, "nav_tours")}
          </Link>
          <Link href={localeHref(locale, "/about")}>
            {t(content, "nav_about")}
          </Link>
          <Link href={localeHref(locale, "/gallery")}>
            {t(content, "nav_gallery")}
          </Link>
          <Link href={localeHref(locale, "/contact")}>
            {t(content, "nav_contact")}
          </Link>
          <Link
            href={localeHref(locale, "/payment")}
            className="rounded-full bg-ink px-4 py-2 text-ivory"
          >
            {t(content, "nav_payment")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
