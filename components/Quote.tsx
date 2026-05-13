"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Send, CheckCircle2, MessageCircle } from "lucide-react";

export default function Quote() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up to Formspree once aunt has email setup
    console.log("Quote request:", form);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="quote" className="py-24 lg:py-32 bg-sun-400 relative overflow-hidden">
      {/* Decorative blobs */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-32 -left-32 w-96 h-96 bg-teal-400 blob opacity-50"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-32 -right-32 w-96 h-96 bg-sun-300 blob-2"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block bg-ink text-sun-400 px-5 py-2 rounded-full mb-6 font-bold text-xs uppercase tracking-widest"
            >
              ★ Get in Touch
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-ink leading-[0.9] tracking-tight mb-8"
            >
              Let's get <br />
              <span className="text-teal-700 italic">that quote.</span>
            </motion.h2>

            <p className="text-ink/80 text-lg leading-relaxed mb-10">
              Tell us about your space — we'll get back within one business
              day. No pressure, no hidden fees. Free estimates always.
            </p>

            <div className="space-y-4">
              <motion.a
                whileHover={{ x: 4 }}
                href="tel:3366937948"
                className="flex items-center gap-4 group bg-ink border-2 border-ink rounded-2xl px-5 py-4 hover:bg-teal-700 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-sun-400 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-ink" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-sun-100/70 font-bold">
                    Call or Text
                  </p>
                  <p className="font-display font-bold text-2xl text-sun-400">
                    (336) 693-7948
                  </p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 4 }}
                href="sms:3366937948"
                className="flex items-center gap-4 group bg-sun-100 border-2 border-ink rounded-2xl px-5 py-4 hover:bg-sun-300 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-sun-100" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-teal-700 font-bold">
                    Quick Text
                  </p>
                  <p className="font-display font-bold text-2xl text-ink">
                    Send a Message
                  </p>
                </div>
              </motion.a>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-sun-100 border-2 border-ink rounded-3xl p-8 lg:p-10 sticker"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                  <CheckCircle2
                    className="w-20 h-20 text-teal-600 mb-6"
                    strokeWidth={2}
                  />
                </motion.div>
                <h3 className="font-display font-bold text-4xl text-ink mb-3">
                  Got it!
                </h3>
                <p className="text-ink/80 max-w-sm text-lg">
                  We'll be in touch within one business day. Need it sooner?
                  Call us at <strong>(336) 693-7948</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-ink font-bold mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-ink font-bold mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-ink font-bold mb-2">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border-2 border-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-ink font-bold mb-2">
                    What Do You Need?
                  </label>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border-2 border-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  >
                    <option value="">Pick a service</option>
                    <option>Residential Cleaning</option>
                    <option>Commercial Cleaning</option>
                    <option>Office Cleaning</option>
                    <option>Pressure Washing</option>
                    <option>Laundry</option>
                    <option>Trash Removal</option>
                    <option>Multiple / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-ink font-bold mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Size of space, location, what you need done, anything else we should know..."
                    className="w-full px-4 py-3 bg-white border-2 border-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-7 py-4 bg-teal-600 hover:bg-teal-700 text-sun-100 font-bold rounded-full border-2 border-ink sticker-teal text-base"
                >
                  Send My Quote Request
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
