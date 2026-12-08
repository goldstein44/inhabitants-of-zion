"use client";

import { motion } from "framer-motion";
import Button from "@/components/shared/Button";
import Container from "@/components/shared/Container";
import { siteConfig } from "@/data/site-config";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gold-400/5 rounded-full blur-2xl" />
      </div>

      <Container className="relative z-10 py-16 md:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-gold-300 bg-white/10 rounded-full border border-gold-400/30">
              Charitable Foundation • Lagos, Nigeria
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            Empowering Lives.{" "}
            <span className="text-gold-400">Restoring Hope.</span>{" "}
            Building Better Futures.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-lg sm:text-xl text-purple-100 leading-relaxed max-w-2xl"
          >
            {siteConfig.mission}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button href="/donate" variant="gold" size="lg">
              Support Our Mission
            </Button>
            <Button
              href="/impact"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white hover:text-purple-900"
            >
              Explore Our Impact
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}