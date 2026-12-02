"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { Search } from "lucide-react";

const communities = [
  { value: "all", label: "All communities" },
  { value: "el-dorado-hills", label: "El Dorado Hills" },
  { value: "folsom", label: "Folsom" },
  { value: "sacramento", label: "Sacramento" },
];

const types = [
  { value: "all", label: "All types" },
  { value: "Single Family", label: "Single Family" },
  { value: "Condo", label: "Condo" },
  { value: "Townhome", label: "Townhome" },
  { value: "Luxury Estate", label: "Luxury Estate" },
  { value: "Land", label: "Land" },
];

const statuses = [
  { value: "all", label: "All statuses" },
  { value: "Active", label: "Active" },
  { value: "Pending", label: "Pending" },
  { value: "Coming Soon", label: "Coming Soon" },
  { value: "Sold", label: "Sold" },
];

const sorts = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "sqft-desc", label: "Largest first" },
];

const fieldClass =
  "w-full border border-border bg-parchment px-3 py-3 text-sm text-charcoal outline-none transition focus:border-gold";

type FilterState = {
  query: string;
  community: string;
  type: string;
  status: string;
  minPrice: string;
  maxPrice: string;
  minBeds: string;
  minBaths: string;
  sort: string;
};

function fromParams(params: URLSearchParams): FilterState {
  return {
    query: params.get("query") ?? "",
    community: params.get("community") ?? "all",
    type: params.get("type") ?? "all",
    status: params.get("status") ?? "all",
    minPrice: params.get("minPrice") ?? "",
    maxPrice: params.get("maxPrice") ?? "",
    minBeds: params.get("minBeds") ?? "",
    minBaths: params.get("minBaths") ?? "",
    sort: params.get("sort") ?? "newest",
  };
}

function toSearchParams(state: FilterState, view?: string | null) {
  const next = new URLSearchParams();
  if (state.query.trim()) next.set("query", state.query.trim());
  if (state.community !== "all") next.set("community", state.community);
  if (state.type !== "all") next.set("type", state.type);
  if (state.status !== "all") next.set("status", state.status);
  if (state.minPrice) next.set("minPrice", state.minPrice);
  if (state.maxPrice) next.set("maxPrice", state.maxPrice);
  if (state.minBeds) next.set("minBeds", state.minBeds);
  if (state.minBaths) next.set("minBaths", state.minBaths);
  if (state.sort && state.sort !== "newest") next.set("sort", state.sort);
  if (view === "map") next.set("view", "map");
  return next;
}

export function PropertyFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<FilterState>(() => fromParams(params));

  useEffect(() => {
    setState(fromParams(params));
  }, [params]);

  const pushState = useCallback(
    (nextState: FilterState) => {
      const next = toSearchParams(nextState, params.get("view"));
      startTransition(() => {
        router.push(`/properties?${next.toString()}`, { scroll: false });
      });
    },
    [params, router]
  );

  const onSelectChange = (key: keyof FilterState, value: string) => {
    const nextState = { ...state, [key]: value };
    setState(nextState);
    pushState(nextState);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    pushState(state);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border border-border bg-ivory-deep/60 p-5 md:p-6"
      aria-busy={pending}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="block md:col-span-2 xl:col-span-2">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Search
          </span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              name="query"
              value={state.query}
              onChange={(e) => setState((s) => ({ ...s, query: e.target.value }))}
              placeholder="City, street, MLS#, neighborhood"
              className={`${fieldClass} pl-10`}
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Community
          </span>
          <select
            className={fieldClass}
            value={state.community}
            onChange={(e) => onSelectChange("community", e.target.value)}
          >
            {communities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Type
          </span>
          <select
            className={fieldClass}
            value={state.type}
            onChange={(e) => onSelectChange("type", e.target.value)}
          >
            {types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Status
          </span>
          <select
            className={fieldClass}
            value={state.status}
            onChange={(e) => onSelectChange("status", e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Min price
          </span>
          <input
            name="minPrice"
            type="number"
            min={0}
            step={10000}
            value={state.minPrice}
            onChange={(e) =>
              setState((s) => ({ ...s, minPrice: e.target.value }))
            }
            placeholder="500000"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Max price
          </span>
          <input
            name="maxPrice"
            type="number"
            min={0}
            step={10000}
            value={state.maxPrice}
            onChange={(e) =>
              setState((s) => ({ ...s, maxPrice: e.target.value }))
            }
            placeholder="2000000"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Beds
          </span>
          <select
            name="minBeds"
            className={fieldClass}
            value={state.minBeds}
            onChange={(e) => onSelectChange("minBeds", e.target.value)}
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Baths
          </span>
          <select
            name="minBaths"
            className={fieldClass}
            value={state.minBaths}
            onChange={(e) => onSelectChange("minBaths", e.target.value)}
          >
            <option value="">Any</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
            Sort
          </span>
          <select
            className={fieldClass}
            value={state.sort}
            onChange={(e) => onSelectChange("sort", e.target.value)}
          >
            {sorts.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end md:col-span-2 xl:col-span-1">
          <button
            type="submit"
            className="w-full bg-charcoal px-4 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition hover:bg-charcoal-soft focus-ring"
          >
            Apply filters
          </button>
        </div>
      </div>
    </form>
  );
}
