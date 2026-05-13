"use client";

import { motion } from "framer-motion";
import Logo from "./Logo";

const stats = [
  { value: "5+", label: "Years Serving" },
  { value: "6", label: "Services" },
  { value: "100%", label: "Local" },
  { value: "$0", label: "Quote Fee" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-teal-500 text-sun-100 relative overflow-hidden">
      {/* Big floating logo */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 opacity-15"
      >
        <Logo size={400} />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text left */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block bg-sun-400 text-ink px-5 py-2 rounded-full border-2 border-ink sticker mb-8 font-bold text-xs uppercase tracking-widest"
            >
              ★ The M & T Story
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-8"
            >
              Family-owned.
              <br />
              <span className="text-sun-400">Locally proud.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-5 text-lg lg:text-xl text-sun-100/90 leading-relaxed max-w-xl"
            >
              <p>
                We started M & T Unique Cleaning over 5 years ago with one
                simple idea: <strong className="text-sun-400">treat every job like it matters</strong> — because
                it does.
              </p>
              <p>
                Today we serve families and small businesses all across the
                Triad. The thing folks tell us most? That they trust us. And
                we don't take that lightly.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    rotate: i % 2 === 0 ? -2 : 2,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="bg-sun-400 text-ink border-2 border-ink rounded-2xl p-4 sticker"
                >
                  <p className="font-display font-black text-3xl lg:text-4xl leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest font-bold mt-2 text-teal-700">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: stacked badge collection */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-4 items-center lg:items-start"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-sun-400 border-4 border-ink rounded-3xl p-6 sticker max-w-sm rotate-2"
            >
              <p className="font-display font-black text-4xl text-ink leading-tight">
                "Honest. <br />Reliable. <br />Done right."
              </p>
              <p className="text-sm font-bold text-teal-700 mt-4 uppercase tracking-wider">
                — Our promise to you
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="bg-sun-100 border-4 border-ink rounded-2xl px-5 py-4 sticker -rotate-3 ml-auto lg:ml-12"
            >
              <p className="font-display font-bold text-2xl text-ink leading-tight">
                Free Estimates ✓
              </p>
              <p className="text-xs text-teal-700 font-semibold mt-1">
                No pressure, ever.
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="bg-ink text-sun-400 border-4 border-ink rounded-2xl px-5 py-4 rotate-1"
            >
              <p className="font-display font-bold text-2xl leading-tight">
                Licensed LLC
              </p>
              <p className="text-xs text-sun-100/70 font-semibold mt-1">
                Insured & Local
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
