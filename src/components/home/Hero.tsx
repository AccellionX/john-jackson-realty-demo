"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { agent } from "@/data/agent";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-charcoal">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=80"
          alt="Cinematic luxury home exterior at dusk representing El Dorado Hills estate living"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-36 md:px-8 md:pb-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-gold-soft">
            {agent.brokerage}
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[0.95] text-ivory sm:text-6xl md:text-7xl lg:text-8xl">
            John Jackson
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/78 md:text-lg">
            Premium representation across El Dorado Hills, Folsom, and greater
            Sacramento—crafted for buyers, sellers, and Bay Area relocators.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/properties" variant="gold">
              Explore properties
            </Button>
            <Button
              href="/valuation"
              variant="secondary"
              className="border-ivory/35 text-ivory hover:border-ivory/70"
            >
              Request valuation
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 hidden items-center gap-8 border-t border-ivory/15 pt-6 text-[11px] uppercase tracking-[0.22em] text-ivory/55 md:flex"
        >
          <span>El Dorado Hills</span>
          <span className="h-px w-8 bg-gold/60" />
          <span>Folsom</span>
          <span className="h-px w-8 bg-gold/60" />
          <span>Sacramento</span>
        </motion.div>
      </div>
    </section>
  );
}
