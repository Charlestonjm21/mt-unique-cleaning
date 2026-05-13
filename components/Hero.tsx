"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Sparkles, Star } from "lucide-react";
import Logo from "./Logo";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-sun-100">
      {/* Decorative blobs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 w-[450px] h-[450px] bg-sun-400 blob opacity-60 -z-0"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 -left-20 w-[400px] h-[400px] bg-teal-100 blob-2 opacity-70 -z-0"
      />

      {/* Floating star sticker - top */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-32 right-[8%] hidden lg:block z-10"
      >
        <svg width="80" height="80" viewBox="0 0 100 100">
          <path
            d="M50 5 L60 35 L92 38 L67 58 L78 90 L50 72 L22 90 L33 58 L8 38 L40 35 Z"
            fill="#F4E96B"
            stroke="#1F1F1A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fontFamily="system-ui"
            fontWeight="800"
            fontSize="14"
            fill="#1F1F1A"
          >
            FREE
          </text>
          <text
            x="50"
            y="68"
            textAnchor="middle"
            fontFamily="system-ui"
            fontWeight="800"
            fontSize="9"
            fill="#1F1F1A"
          >
            QUOTES
          </text>
        </svg>
      </motion.div>

      {/* "Since 2020" badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ duration: 0.6, delay: 1, type: "spring" }}
        className="absolute top-44 left-[5%] hidden md:block z-10"
      >
        <div className="bg-teal-500 text-sun-100 px-4 py-2 rounded-full border-2 border-ink sticker font-bold text-sm">
          ★ EST. 2020
        </div>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-6 lg:mb-8"
        >
          <Sparkles className="w-4 h-4 text-teal-600" />
          <p className="text-xs uppercase tracking-[0.25em] font-bold text-teal-700">
            The Triad's Friendliest Cleaning Crew
          </p>
        </motion.div>

        {/* Massive headline */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display font-bold text-[52px] sm:text-7xl lg:text-[112px] xl:text-[128px] leading-[0.88] tracking-tight text-ink"
          >
            We clean
            <br />
            <span className="inline-flex items-center gap-2 lg:gap-4 flex-wrap">
              homes,
              <motion.span
                animate={{ rotate: [0, -3, 3, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-block bg-sun-400 px-4 lg:px-6 py-1 lg:py-2 rounded-2xl border-4 border-ink -rotate-2"
              >
                offices,
              </motion.span>
            </span>
            <br />
            and <span className="scribble">everything</span>
            <br />
            in between.
          </motion.h1>
        </div>

        {/* Sub + CTAs in a split */}
        <div className="mt-12 lg:mt-16 grid lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="text-lg lg:text-xl text-ink/80 leading-relaxed max-w-2xl">
              M & T Unique Cleaning is a family-owned company serving Graham,
              Burlington, Greensboro and across the Triad. From spotless
              residential cleans to pressure washing and trash removal — we
              do it all, and we do it right.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#quote"
                className="group inline-flex items-center gap-2 px-7 py-4 bg-teal-600 hover:bg-teal-700 text-sun-100 font-bold rounded-full border-2 border-ink sticker-teal text-base"
              >
                Get My Free Quote
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="tel:3366937948"
                className="inline-flex items-center gap-2 px-7 py-4 bg-sun-400 text-ink font-bold rounded-full border-2 border-ink sticker"
              >
                <Phone className="w-4 h-4" strokeWidth={2.5} />
                Call (336) 693-7948
              </motion.a>
            </div>
          </motion.div>

          {/* Right side - rating sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.7, delay: 0.9, type: "spring" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="bg-sun-400 border-4 border-ink rounded-3xl p-6 max-w-xs sticker">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-ink text-ink"
                  />
                ))}
              </div>
              <p className="font-display text-2xl font-bold text-ink leading-tight mb-3">
                "Best cleaning service in the Triad. Hands down."
              </p>
              <p className="text-xs uppercase tracking-widest font-bold text-teal-700">
                — Happy Client, Burlington
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
