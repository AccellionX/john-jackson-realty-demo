"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import type { LeadPayload } from "@/lib/idx/types";
import { Button } from "@/components/ui/Button";

const statuses: NonNullable<LeadPayload["status"]>[] = [
  "new",
  "contacted",
  "qualified",
  "closed",
];

export function LeadDashboard() {
  const [leads, setLeads] = useState<LeadPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (!res.ok) throw new Error("Unable to load leads.");
      const data = await res.json();
      setLeads(data.leads ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load leads.");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = (id: string, status: NonNullable<LeadPayload["status"]>) => {
    startTransition(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, status }),
        });
        if (!res.ok) throw new Error("Unable to update status.");
        await load();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to update status.");
      }
    });
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Lightweight in-memory demo CRM. Refreshing the server may reset seed
          data.
        </p>
        <Button type="button" variant="secondary" onClick={load} disabled={loading}>
          Refresh
        </Button>
      </div>

      {error ? (
        <p className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
          {error}
        </p>
      ) : null}

      {loading ? (
        <p className="text-muted">Loading leads…</p>
      ) : leads.length === 0 ? (
        <p className="border border-border bg-parchment p-8 text-muted">
          No leads yet. Submit a contact, valuation, or viewing form to populate
          this dashboard.
        </p>
      ) : (
        <div className="overflow-x-auto border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-ivory-deep text-[11px] uppercase tracking-[0.18em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Lead</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-border align-top">
                  <td className="px-4 py-4">
                    <p className="font-medium text-charcoal">{lead.name}</p>
                    <p className="text-muted">{lead.email}</p>
                    {lead.phone ? <p className="text-muted">{lead.phone}</p> : null}
                    {lead.message ? (
                      <p className="mt-2 max-w-sm text-ink">{lead.message}</p>
                    ) : null}
                    {lead.propertyAddress ? (
                      <p className="mt-1 text-xs text-gold-deep">
                        {lead.propertyAddress}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-4 capitalize text-ink">{lead.type}</td>
                  <td className="px-4 py-4 text-muted">{lead.sourcePage}</td>
                  <td className="px-4 py-4">
                    <select
                      className="border border-border bg-parchment px-2 py-2 focus-ring"
                      value={lead.status ?? "new"}
                      disabled={pending}
                      aria-label={`Status for ${lead.name}`}
                      onChange={(e) =>
                        updateStatus(
                          lead.id!,
                          e.target.value as NonNullable<LeadPayload["status"]>
                        )
                      }
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-4 text-muted">
                    {lead.createdAt
                      ? new Date(lead.createdAt).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
