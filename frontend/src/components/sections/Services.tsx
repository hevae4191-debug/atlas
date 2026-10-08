"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { packs } from "@/data/packs";
import { creatives } from "@/data/creative";

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Nos services
          </p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Trois packs pour avancer à votre rythme
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {packs.map((pack, i) => (
            <motion.div
              key={pack.slug}
              className={`flex flex-col rounded-2xl border p-8 ${
                pack.highlighted
                  ? "border-accent bg-surface shadow-[0_0_60px_-15px] shadow-accent/50"
                  : "border-border bg-surface"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -8 }}
            >
              {pack.highlighted && (
                <span className="mb-4 w-fit rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                  Le plus choisi
                </span>
              )}
              <h3 className="text-2xl font-semibold">{pack.name}</h3>
              <p className="mt-2 text-muted">{pack.tagline}</p>
              <p className="mt-4 text-sm text-muted">{pack.audience}</p>

              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 text-accent-2">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between text-xs text-muted">
                <span>Délai : {pack.delay}</span>
                <span className="font-medium text-foreground">{pack.price}</span>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href={`/services/${pack.slug}`}
                  className="rounded-full border border-border px-6 py-3 text-center font-medium text-foreground transition-colors hover:border-accent"
                >
                  En savoir plus
                </Link>
                <Link
                  href={`/?pack=${pack.slug}#contact`}
                  className={`rounded-full px-6 py-3 text-center font-medium ${
                    pack.highlighted
                      ? "bg-accent text-white"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  Choisir ce pack
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mb-10 mt-28 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Création et impression
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Services créatifs
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Logo, affiches, flyers, filtres Snapchat et impression : tout pour
            votre communication visuelle.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creatives.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/creations/${c.slug}`}
                className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{c.tagline}</p>
                <span className="mt-5 text-sm font-medium text-accent-2">
                  En savoir plus →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}