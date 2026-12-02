import Link from "next/link";
import { agent } from "@/data/agent";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/properties", label: "Property Search" },
      { href: "/communities", label: "Communities" },
      { href: "/relocation", label: "Relocation Hub" },
      { href: "/mortgage-calculator", label: "Mortgage Calculator" },
    ],
  },
  {
    title: "Guidance",
    links: [
      { href: "/buyers", label: "Buyer Resources" },
      { href: "/sellers", label: "Seller Resources" },
      { href: "/valuation", label: "Home Valuation" },
      { href: "/blog", label: "Journal" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/videos", label: "Video Showcase" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/dashboard", label: "Lead Dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-3xl">John Jackson Realty</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/65">
            {agent.shortBio}
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-gold-soft">
            El Dorado Hills · Folsom · Sacramento
          </p>
          <div className="mt-6 space-y-2 text-sm text-ivory/75">
            <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`} className="block focus-ring">
              {agent.phone}
            </a>
            <a href={`mailto:${agent.email}`} className="block focus-ring">
              {agent.email}
            </a>
            <p>{agent.office.address}</p>
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft">
              {column.title}
            </p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-ivory focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} John Jackson Realty Demo. Not a live
            brokerage portal.
          </p>
          <p>
            Demo listings only — no live MLS/IDX connection. Sample testimonials
            are not real client reviews.
          </p>
        </div>
      </div>
    </footer>
  );
}
