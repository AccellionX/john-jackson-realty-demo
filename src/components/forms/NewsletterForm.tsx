"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const name = String(form.get("name") ?? "").trim() || "Newsletter subscriber";

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          name,
          email,
          sourcePage: "/blog",
          message: "Newsletter signup (demo)",
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="text-sm text-ivory/80" role="status">
        Demo signup captured in the lead dashboard.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="w-full border border-ivory/20 bg-charcoal-soft px-4 py-3 text-sm text-ivory outline-none focus:border-gold"
        />
        <input type="hidden" name="name" value="Newsletter subscriber" />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-gold-deep px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-gold focus-ring disabled:opacity-60"
        >
          {status === "loading" ? "Saving…" : "Subscribe"}
        </button>
      </div>
      {status === "error" ? (
        <p className="text-sm text-red-200" role="alert">
          Unable to save signup.
        </p>
      ) : null}
    </form>
  );
}
