"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { LeadPayload } from "@/lib/idx/types";

type LeadType = LeadPayload["type"];

interface LeadFormProps {
  type: LeadType;
  sourcePage: string;
  propertyId?: string;
  propertyAddress?: string;
  submitLabel?: string;
  showDate?: boolean;
  showAddress?: boolean;
}

const fieldClass =
  "w-full border border-border bg-parchment px-4 py-3 text-sm text-charcoal outline-none transition focus:border-gold";

export function LeadForm({
  type,
  sourcePage,
  propertyId,
  propertyAddress,
  submitLabel = "Send message",
  showDate = false,
  showAddress = false,
}: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      type,
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim() || undefined,
      message: String(form.get("message") ?? "").trim() || undefined,
      preferredDate: String(form.get("preferredDate") ?? "").trim() || undefined,
      propertyAddress:
        String(form.get("propertyAddress") ?? "").trim() ||
        propertyAddress ||
        undefined,
      propertyId,
      sourcePage,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit right now.");
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-gold/40 bg-ivory-deep/70 p-8"
        role="status"
        aria-live="polite"
      >
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
          Demo submission received
        </p>
        <h3 className="mt-3 font-display text-3xl text-charcoal">
          Thank you — your note is in the lead dashboard.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          This is a demonstration capture flow. In production, this would notify
          the brokerage CRM and send a confirmation email.
        </p>
        <button
          type="button"
          className="mt-6 text-[11px] uppercase tracking-[0.2em] text-gold-deep underline-offset-4 hover:underline focus-ring"
          onClick={() => setStatus("idle")}
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Full name
          </span>
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Phone
          </span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </label>
        {showDate ? (
          <label className="block">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              Preferred date
            </span>
            <input name="preferredDate" type="date" className={fieldClass} />
          </label>
        ) : (
          <div className="hidden md:block" />
        )}
      </div>

      {showAddress ? (
        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Property address
          </span>
          <input
            name="propertyAddress"
            defaultValue={propertyAddress}
            required
            className={fieldClass}
            placeholder="Street, city, ZIP"
          />
        </label>
      ) : null}

      <label className="block">
        <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
          Message
        </span>
        <textarea
          name="message"
          rows={5}
          className={fieldClass}
          placeholder="Tell us what you’re exploring…"
        />
      </label>

      {status === "error" ? (
        <p className="text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : submitLabel}
        </Button>
        <p className="text-xs text-muted">
          Demo form — stored in the on-site lead dashboard only.
        </p>
      </div>
    </form>
  );
}
