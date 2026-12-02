"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { agent } from "@/data/agent";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const nav = [
  { href: "/properties", label: "Properties" },
  {
    href: "/communities",
    label: "Communities",
    children: [
      { href: "/communities/el-dorado-hills", label: "El Dorado Hills" },
      { href: "/communities/folsom", label: "Folsom" },
      { href: "/communities/sacramento", label: "Sacramento" },
    ],
  },
  { href: "/relocation", label: "Relocation" },
  { href: "/buyers", label: "Buyers" },
  { href: "/sellers", label: "Sellers" },
  { href: "/mortgage-calculator", label: "Calculator" },
  { href: "/blog", label: "Journal" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [communitiesOpen, setCommunitiesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const communitiesMenuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setCommunitiesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const firstLink = mobileNavRef.current?.querySelector("a");
    firstLink?.focus();

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!communitiesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCommunitiesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [communitiesOpen]);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border bg-ivory/92 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group focus-ring" aria-label="John Jackson Realty home">
          <div
            className={cn(
              "font-display text-2xl tracking-tight transition-colors",
              solid ? "text-charcoal" : "text-ivory"
            )}
          >
            John Jackson
            <span
              className={cn(
                "mt-0.5 block text-[10px] uppercase tracking-[0.32em]",
                solid ? "text-gold" : "text-gold-soft"
              )}
            >
              Realty
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setCommunitiesOpen(true)}
                onMouseLeave={() => setCommunitiesOpen(false)}
                onFocusCapture={() => setCommunitiesOpen(true)}
                onBlurCapture={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setCommunitiesOpen(false);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "text-[11px] uppercase tracking-[0.2em] transition-colors focus-ring",
                    solid
                      ? pathname.startsWith(item.href)
                        ? "text-gold-deep"
                        : "text-ink hover:text-gold-deep"
                      : "text-ivory/85 hover:text-ivory"
                  )}
                  aria-expanded={communitiesOpen}
                  aria-haspopup="true"
                  aria-controls={communitiesMenuId}
                >
                  {item.label}
                </Link>
                <AnimatePresence>
                  {communitiesOpen ? (
                    <motion.div
                      id={communitiesMenuId}
                      role="menu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-0 top-full pt-3"
                    >
                      <div className="min-w-[220px] border border-border bg-parchment p-3 shadow-[var(--shadow-soft)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            className="block px-3 py-2.5 text-sm text-ink transition-colors hover:bg-ivory-deep hover:text-charcoal focus-ring"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[11px] uppercase tracking-[0.2em] transition-colors focus-ring",
                  solid
                    ? pathname.startsWith(item.href)
                      ? "text-gold-deep"
                      : "text-ink hover:text-gold-deep"
                    : "text-ivory/85 hover:text-ivory"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
            className={cn(
              "hidden items-center gap-2 text-[11px] uppercase tracking-[0.18em] md:inline-flex focus-ring",
              solid ? "text-ink" : "text-ivory/90"
            )}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            {agent.phone}
          </a>
          <Button
            href="/contact"
            variant={solid ? "primary" : "gold"}
            className="hidden sm:inline-flex"
          >
            Contact
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center border xl:hidden focus-ring",
              solid
                ? "border-border text-charcoal"
                : "border-ivory/30 text-ivory"
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={mobileNavRef}
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-ivory xl:hidden"
            aria-label="Mobile"
          >
            <div className="flex max-h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto px-5 py-6">
              {nav.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-3 font-display text-3xl text-charcoal focus-ring"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="mb-2 ml-1 flex flex-col border-l border-stone pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="py-2 text-sm text-muted focus-ring"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <Link
                href="/videos"
                className="block py-3 font-display text-3xl text-charcoal focus-ring"
              >
                Videos
              </Link>
              <Link
                href="/testimonials"
                className="block py-3 font-display text-3xl text-charcoal focus-ring"
              >
                Testimonials
              </Link>
              <Link
                href="/valuation"
                className="block py-3 font-display text-3xl text-charcoal focus-ring"
              >
                Home Valuation
              </Link>
              <Link
                href="/dashboard"
                className="block py-3 font-display text-3xl text-charcoal focus-ring"
              >
                Lead Dashboard
              </Link>
              <div className="mt-4 flex flex-col gap-3">
                <Button href="/contact">Contact John</Button>
                <a
                  href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                  className="text-center text-sm text-muted focus-ring"
                >
                  {agent.phone}
                </a>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
