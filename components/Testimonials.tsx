"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, GripHorizontal } from "lucide-react";

const reviews = [
  {
    quote:
      "M & T has been cleaning our home for over a year. Always on time, always thorough. I look forward to cleaning day.",
    author: "Sarah K.",
    location: "Burlington, NC",
    service: "Residential",
    rotate: -2,
    bg: "bg-sun-400",
  },
  {
    quote:
      "Pressure washed our entire driveway and deck. Looked brand new. Best money I've spent on our house.",
    author: "Marcus D.",
    location: "Graham, NC",
    service: "Pressure Washing",
    rotate: 1.5,
    bg: "bg-teal-400",
  },
  {
    quote:
      "We use them for our office every week. Clean, professional, never a complaint. Highly recommend.",
    author: "Janelle R.",
    location: "Mebane, NC",
    service: "Office Cleaning",
    rotate: -1,
    bg: "bg-sun-400",
  },
  {
    quote:
      "They handle our laundry weekly. It's a lifesaver for our family of five. Folded perfect every time.",
    author: "David L.",
    location: "Greensboro, NC",
    service: "Laundry",
    rotate: 2,
    bg: "bg-teal-400",
  },
  {
    quote:
      "Did a full trash haul after our move. Showed up on time, hauled everything, left the place spotless.",
    author: "Tasha M.",
    location: "Elon, NC",
    service: "Trash Removal",
    rotate: -1.5,
    bg: "bg-sun-400",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.scrollWidth - ref.current.offsetWidth);
    }
  }, []);

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-ink text-sun-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block bg-sun-400 text-ink px-5 py-2 rounded-full border-2 border-sun-400 mb-6 -rotate-2 font-bold text-xs uppercase tracking-widest"
            >
              ★ The Word on the Street
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
            >
              Folks love <br />
              <span className="text-sun-400">working with us.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-sun-400/70 text-sm font-bold uppercase tracking-widest"
          >
            <GripHorizontal className="w-4 h-4" />
            Drag to explore
          </motion.div>
        </div>
      </div>

      {/* Draggable carousel */}
      <motion.div
        ref={ref}
        className="overflow-hidden cursor-grab active:cursor-grabbing pl-6 lg:pl-8"
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-6 lg:gap-8 pb-2"
        >
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0, rotate: r.rotate }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${r.bg} text-ink min-w-[300px] sm:min-w-[400px] max-w-[400px] flex-shrink-0 border-2 border-sun-400 rounded-3xl p-7 select-none`}
              style={{ boxShadow: "6px 6px 0 0 #F4E96B" }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-ink text-ink" />
                ))}
              </div>
              <p className="font-display font-bold text-2xl lg:text-3xl leading-tight mb-6">
                "{r.quote}"
              </p>
              <div className="pt-4 border-t-2 border-ink/20 flex items-center justify-between">
                <div>
                  <p className="font-bold">{r.author}</p>
                  <p className="text-sm text-ink/70">{r.location}</p>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold bg-ink text-sun-400 px-2 py-1 rounded-full">
                  {r.service}
                </span>
              </div>
            </motion.div>
          ))}
          {/* Spacer */}
          <div className="min-w-[20px] flex-shrink-0" />
        </motion.div>
      </motion.div>
    </section>
  );
}
