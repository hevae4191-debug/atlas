"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 text-center">
      <motion.div
        aria-hidden
        className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-32 right-1/4 h-[26rem] w-[26rem] rounded-full bg-accent-2/20 blur-[120px]"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <motion.div
          className="relative h-36 w-36 overflow-hidden rounded-3xl bg-black shadow-[0_0_80px_-20px] shadow-accent md:h-44 md:w-44"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image
            src="/logo.jpeg"
            alt="Logo ATLAS"
            fill
            sizes="176px"
            className="object-contain"
            priority
          />
        </motion.div>

        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-accent-2"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          Agence digitale
        </motion.p>

        <motion.h1
          className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-8xl"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        >
          ATLAS
        </motion.h1>

        <motion.p
          className="max-w-xl text-lg text-muted"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Des solutions clé en main et sur mesure pour structurer, promouvoir
          et automatiser la croissance de votre entreprise.
        </motion.p>

        <motion.div
          className="mt-4 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
        >
          <motion.a
            href="#services"
            className="rounded-full bg-accent px-7 py-3 font-medium text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Découvrir nos services
          </motion.a>
          <motion.a
            href="#contact"
            className="rounded-full border border-border px-7 py-3 font-medium text-foreground"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Nous contacter
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}