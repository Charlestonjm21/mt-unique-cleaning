"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const cities = [
  { name: "Graham", primary: true },
  { name: "Burlington", primary: true },
  { name: "Greensboro", primary: true },
  { name: "Mebane" },
  { name: "Elon" },
  { name: "Haw River" },
  { name: "Gibsonville" },
  { name: "High Point" },
  { name: "Whitsett" },
  { name: "Snow Camp" },
  { name: "Saxapahaw" },
  { name: "Alamance" },
];

export default function ServiceArea() {
  return (
    <section id="area" className="py-24 lg:py-32 bg-sun-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-block bg-sun-400 text-ink px-5 py-2 rounded-full border-2 border-ink sticker mb-6 rotate-2 font-bold text-xs uppercase tracking-widest"
          >
            ★ Where We Clean
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-ink leading-[0.95] tracking-tight max-w-4xl mx-auto"
          >
            All across <br />
            <span className="text-teal-600 italic">the Triad.</span>
          </motion.h2>
        </div>

        {/* City pills */}
        <div className="flex flex-wrap justify-center gap-3 lg:gap-4 max-w-4xl mx-auto">
          {cities.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: (i % 5) - 2,
              }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.5, delay: i * 0.04 }}
              whileHover={{ scale: 1.1, rotate: 0, y: -4 }}
              className={`${
                city.primary
                  ? "bg-teal-500 text-sun-100 border-ink sticker-teal"
                  : "bg-sun-400 text-ink border-ink sticker"
              } border-2 rounded-full px-5 py-2.5 font-bold text-base lg:text-lg cursor-default flex items-center gap-2`}
            >
              <MapPin className="w-4 h-4" strokeWidth={2.5} />
              {city.name}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-ink/70 text-lg"
        >
          Don't see your town?{" "}
          <a
            href="tel:3366937948"
            className="font-bold text-teal-700 underline decoration-2 underline-offset-4 hover:text-teal-800"
          >
            Just call us
          </a>{" "}
          — we probably cover it.
        </motion.p>
      </div>
    </section>
  );
}
