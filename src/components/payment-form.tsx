"use client";

import { useState } from "react";

import type { PublicContentMap } from "@/lib/content";
import { t } from "@/lib/content";

const runtime = globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
};

export function PaymentForm({
  locale,
  tourSlug,
  defaultAmountMinor,
  minAmountMinor,
  maxAmountMinor,
  currency,
  checkboxText,
  policyVersionRefs,
  content,
}: {
  locale: string;
  tourSlug?: string;
  defaultAmountMinor: number;
  minAmountMinor: number;
  maxAmountMinor: number;
  currency: string;
  checkboxText: string;
  policyVersionRefs: string[];
  content: PublicContentMap;
}) {
  const [email, setEmail] = useState("");
  const [amountMinor, setAmountMinor] = useState(defaultAmountMinor);
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(
        `${runtime.process?.env?.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api"}/public/payment-attempts`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            locale,
            email,
            amountMinor,
            currency,
            providerKey: "manual_sandbox",
            tourSlug,
            consent: {
              accepted,
              checkboxText,
              acceptedPolicyVersionRefs: policyVersionRefs,
            },
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Unable to create payment attempt");
      }

      const data = await response.json();
      window.location.href = data.checkoutUrl;
    } catch {
      setError(t(content, "payment_form_error_message"));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm text-slate-700">
        {t(content, "payment_form_email_label")}
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          className="rounded-full border border-slate-300 px-4 py-3"
          required
        />
      </label>
      <label className="grid gap-2 text-sm text-slate-700">
        {t(content, "payment_form_amount_label")}
        <input
          value={amountMinor}
          onChange={(event) => setAmountMinor(Number(event.target.value))}
          type="number"
          min={minAmountMinor}
          max={maxAmountMinor}
          className="rounded-full border border-slate-300 px-4 py-3"
          required
        />
      </label>
      <label className="flex items-start gap-3 rounded-[1.5rem] border border-slate-200 p-4 text-sm leading-6 text-slate-700">
        <input
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
          type="checkbox"
          required
          className="mt-1"
        />
        <span>{checkboxText}</span>
      </label>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <button
        disabled={submitting}
        className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-white disabled:opacity-70"
      >
        {submitting
          ? t(content, "payment_form_submitting_label")
          : t(content, "payment_form_submit_label")}
      </button>
    </form>
  );
}
