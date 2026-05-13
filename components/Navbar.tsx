"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Area", href: "#area" },
  { name: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-3 rounded-full border-2 border-ink transition-all duration-300 ${
            scrolled ? "bg-sun-400 sticker" : "bg-sun-100"
          }`}
        >
          <a href="#" className="flex items-center gap-3 group">
            <div className="hover-wobble">
              <Logo size={40} />
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="font-display font-bold text-ink text-base">
                M & T Unique
              </p>
              <p className="text-[10px] uppercase tracking-widest text-teal-700 font-semibold">
                Cleaning LLC
              </p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-ink hover:text-teal-700 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="tel:3366937948"
              className="hidden md:flex items-center gap-2 text-sm font-bold text-ink"
            >
              <Phone className="w-4 h-4" strokeWidth={2.5} />
              (336) 693-7948
            </a>
            <a
              href="#quote"
              className="hidden sm:inline-block px-5 py-2 bg-teal-600 hover:bg-teal-700 text-sun-100 text-sm font-bold rounded-full border-2 border-ink sticker-teal transition-all"
            >
              Get a Quote →
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 -mr-2"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-2 mx-4 sm:mx-6 lg:mx-8"
          >
            <div className="bg-sun-100 border-2 border-ink rounded-3xl p-6 sticker">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-bold text-ink"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="tel:3366937948"
                  className="flex items-center gap-2 text-teal-700 font-bold mt-2"
                >
                  <Phone className="w-4 h-4" />
                  (336) 693-7948
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
