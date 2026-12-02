"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/utils";

function payment(principal: number, annualRate: number, years: number) {
  if (principal <= 0 || years <= 0) return 0;
  const monthlyRate = annualRate / 100 / 12;
  const n = years * 12;
  if (monthlyRate === 0) return principal / n;
  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
    (Math.pow(1 + monthlyRate, n) - 1)
  );
}

export function MortgageCalculator({
  defaultPrice = 975000,
}: {
  defaultPrice?: number;
}) {
  const [price, setPrice] = useState(defaultPrice);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [taxAnnual, setTaxAnnual] = useState(Math.round(defaultPrice * 0.011));
  const [insuranceAnnual, setInsuranceAnnual] = useState(2400);
  const [hoaMonthly, setHoaMonthly] = useState(0);

  const result = useMemo(() => {
    const downPayment = price * (downPaymentPct / 100);
    const loan = Math.max(0, price - downPayment);
    const principalInterest = payment(loan, rate, term);
    const taxes = taxAnnual / 12;
    const insurance = insuranceAnnual / 12;
    const total = principalInterest + taxes + insurance + hoaMonthly;
    return { downPayment, loan, principalInterest, taxes, insurance, total };
  }, [price, downPaymentPct, rate, term, taxAnnual, insuranceAnnual, hoaMonthly]);

  const field =
    "w-full border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-gold";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-5 border border-border bg-ivory-deep/50 p-6 md:p-8">
        <label className="block">
          <div className="mb-2 flex justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
            <span>Home price</span>
            <span>{formatCurrency(price)}</span>
          </div>
          <input
            type="range"
            min={250000}
            max={3500000}
            step={5000}
            value={price}
            onChange={(e) => {
              const next = Number(e.target.value);
              setPrice(next);
              setTaxAnnual(Math.round(next * 0.011));
            }}
            className="w-full accent-gold"
            aria-valuetext={formatCurrency(price)}
          />
          <input
            type="number"
            className={`${field} mt-3`}
            value={price}
            onChange={(e) => {
              const next = Number(e.target.value) || 0;
              setPrice(next);
              setTaxAnnual(Math.round(next * 0.011));
            }}
          />
        </label>

        <label className="block">
          <div className="mb-2 flex justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
            <span>Down payment</span>
            <span>
              {downPaymentPct}% · {formatCurrency(result.downPayment)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={50}
            step={1}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              Interest rate (%)
            </span>
            <input
              type="number"
              step={0.125}
              min={0}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value) || 0)}
              className={field}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              Loan term (years)
            </span>
            <select
              className={field}
              value={term}
              onChange={(e) => setTerm(Number(e.target.value))}
            >
              <option value={15}>15</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              Annual property tax (est.)
            </span>
            <input
              type="number"
              value={taxAnnual}
              onChange={(e) => setTaxAnnual(Number(e.target.value) || 0)}
              className={field}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              Annual insurance (est.)
            </span>
            <input
              type="number"
              value={insuranceAnnual}
              onChange={(e) => setInsuranceAnnual(Number(e.target.value) || 0)}
              className={field}
            />
          </label>
          <label className="block md:col-span-2">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted">
              HOA monthly
            </span>
            <input
              type="number"
              value={hoaMonthly}
              onChange={(e) => setHoaMonthly(Number(e.target.value) || 0)}
              className={field}
            />
          </label>
        </div>
      </div>

      <div className="border border-border bg-charcoal p-6 text-ivory md:p-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft">
          Estimated monthly payment
        </p>
        <p className="mt-4 font-display text-5xl md:text-6xl">
          {formatCurrency(Math.round(result.total))}
        </p>
        <p className="mt-3 text-sm text-ivory/60">
          Illustrative demo estimate only — not a lender quote.
        </p>

        <dl className="mt-10 space-y-4 border-t border-ivory/15 pt-8 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">Principal & interest</dt>
            <dd>{formatCurrency(Math.round(result.principalInterest))}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">Property tax</dt>
            <dd>{formatCurrency(Math.round(result.taxes))}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">Insurance</dt>
            <dd>{formatCurrency(Math.round(result.insurance))}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">HOA</dt>
            <dd>{formatCurrency(Math.round(hoaMonthly))}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-ivory/15 pt-4">
            <dt className="text-ivory/60">Loan amount</dt>
            <dd>{formatCurrency(Math.round(result.loan))}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
