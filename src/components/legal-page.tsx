import { getLocalizedValue } from "@uztour/utils";
import type { Locale } from "@uztour/config";

import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

type LegalDoc = {
  title: string;
  body: string;
  effectiveAt: string;
  versionNumber: number;
};

export function LegalPage({
  locale,
  doc,
  content,
}: {
  locale: Locale;
  doc: LegalDoc;
  content: PublicContentMap;
}) {
  return (
    <div className="container-shell section-space max-w-4xl">
      <p className="eyebrow">{t(content, "legal_eyebrow")}</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">{doc.title}</h1>
      <p className="mt-3 text-sm text-slate-500">
        {t(content, "legal_version_label")} {doc.versionNumber} ·{" "}
        {t(content, "legal_effective_label")}{" "}
        {new Date(doc.effectiveAt).toLocaleDateString(locale)}
      </p>
      <div
        className="prose-rich mt-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card"
        dangerouslySetInnerHTML={{ __html: doc.body }}
      />
    </div>
  );
}
