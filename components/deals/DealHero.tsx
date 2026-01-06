"use client";

import { AuroraBackground } from "@/components/ui/aurora-background";
import { SparklesCore } from "@/components/ui/sparkles";
import { Button } from "@/components/ui/moving-border";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function DealHero() {
  return (
    <AuroraBackground>
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 max-w-4xl"
        >
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium text-purple-300">
              Täglich neue Schnäppchen entdecken
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <SparklesCore sparkleCount={30}>
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Die besten Deals
              </span>
            </SparklesCore>
            <br />
            <span className="text-white">des Tages</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-neutral-300 max-w-2xl mx-auto leading-relaxed"
          >
            Entdecke exklusive Angebote, Rabatte bis zu 70% und spare bares
            Geld bei deinen Lieblingsprodukten. Jeden Tag neue Top-Deals!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/deals">
              <Button
                borderRadius="1rem"
                className="px-8 py-4 text-lg font-semibold"
              >
                <span className="flex items-center space-x-2">
                  <span>Alle Deals entdecken</span>
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </Link>

            <Link href="/blog">
              <button className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all">
                Shopping-Tipps lesen
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8"
          >
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-neutral-400">Aktive Deals</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white">50K+</div>
              <div className="text-sm text-neutral-400">Zufriedene User</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white">70%</div>
              <div className="text-sm text-neutral-400">Max. Ersparnis</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}
