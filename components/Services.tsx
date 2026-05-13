"use client";

import { motion } from "framer-motion";
import { Home, Building2, Briefcase, Droplets, Shirt, Trash2 } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential",
    desc: "Recurring weekly, bi-weekly, or monthly cleans. We treat your home like our own.",
    rotate: -2,
    bg: "bg-sun-400",
    num: "01",
  },
  {
    icon: Building2,
    title: "Commercial Cleaning",
    desc: "Storefronts, retail, restaurants — we keep your business spotless and customer-ready.",
    rotate: 1.5,
    bg: "bg-teal-400",
    num: "02",
  },
  {
    icon: Briefcase,
    title: "Office Cleaning",
    desc: "Daily, weekly, or after-hours office cleans. Desks, restrooms, break rooms — everything.",
    rotate: -1,
    bg: "bg-sun-400",
    num: "03",
  },
  {
    icon: Droplets,
    title: "Pressure Washing",
    desc: "Driveways, sidewalks, decks, siding. Blast away years of grime in one visit.",
    rotate: 2,
    bg: "bg-teal-400",
    num: "04",
  },
  {
    icon: Shirt,
    title: "Laundry",
    desc: "Wash, dry, fold. Perfect for busy families, Airbnb hosts, and small businesses.",
    rotate: -1.5,
    bg: "bg-sun-400",
    num: "05",
  },
  {
    icon: Trash2,
    title: "Trash Removal",
    desc: "Bulk junk, post-move debris, regular pickup. We haul it so you don't have to.",
    rotate: 1,
    bg: "bg-teal-400",
    num: "06",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-sun-100 relative overflow-hidden">
      {/* Decorative squiggle behind heading */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-block bg-teal-500 text-sun-100 px-5 py-2 rounded-full border-2 border-ink sticker-teal mb-6 -rotate-2 font-bold text-xs uppercase tracking-widest"
          >
            ★ What We Do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-ink leading-[0.95] tracking-tight"
          >
            Six services. <br />
            <span className="text-teal-600 italic">One phone call.</span>
          </motion.h2>
        </div>

        {/* Sticker cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: s.rotate }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              className={`${s.bg} border-2 border-ink rounded-3xl p-7 sticker cursor-default relative`}
            >
              {/* Number tag */}
              <div className="absolute -top-3 -right-3 bg-ink text-sun-400 w-12 h-12 rounded-full border-2 border-ink flex items-center justify-center font-display font-black text-lg">
                {s.num}
              </div>
              <div className="bg-ink/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
                <s.icon className="w-7 h-7 text-ink" strokeWidth={2} />
              </div>
              <h3 className="font-display font-bold text-3xl text-ink leading-tight mb-3">
                {s.title}
              </h3>
              <p className="text-ink/80 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-ink/70 text-lg mb-5">
            Need a custom service combo?{" "}
            <span className="font-bold text-ink">Just ask.</span>
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#quote"
            className="inline-flex items-center gap-2 px-7 py-4 bg-ink text-sun-400 font-bold rounded-full border-2 border-ink hover:bg-teal-700 hover:text-sun-100 transition-colors"
          >
            Build Your Quote →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
