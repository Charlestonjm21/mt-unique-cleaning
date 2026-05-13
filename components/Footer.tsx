"use client";

import { Phone, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-sun-100 border-t-4 border-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Logo size={56} />
              <div>
                <p className="font-display font-bold text-xl">M & T Unique</p>
                <p className="text-[10px] uppercase tracking-widest text-sun-400 font-bold">
                  Cleaning LLC
                </p>
              </div>
            </div>
            <p className="text-sun-100/70 max-w-sm leading-relaxed text-lg">
              Family-owned, locally proud. We handle the dirty work so you
              don't have to.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-widest text-sun-400 font-bold mb-5">
              Contact
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:3366937948"
                  className="flex items-center gap-2 text-sun-100/80 hover:text-sun-400 transition-colors font-medium"
                >
                  <Phone className="w-4 h-4" strokeWidth={2.5} />
                  (336) 693-7948
                </a>
              </li>
              <li>
                <a
                  href="sms:3366937948"
                  className="flex items-center gap-2 text-sun-100/80 hover:text-sun-400 transition-colors font-medium"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                  Text us
                </a>
              </li>
              <li className="flex items-center gap-2 text-sun-100/80">
                <MapPin className="w-4 h-4" strokeWidth={2.5} />
                Graham, NC
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-widest text-sun-400 font-bold mb-5">
              Explore
            </p>
            <ul className="space-y-3">
              {[
                ["Services", "#services"],
                ["About", "#about"],
                ["Service Area", "#area"],
                ["Reviews", "#reviews"],
                ["Get a Quote", "#quote"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sun-100/80 hover:text-sun-400 transition-colors font-medium"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-sun-100/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-sun-100/50">
          <p>
            © {new Date().getFullYear()} M & T Unique Cleaning LLC. All rights
            reserved.
          </p>
          <p className="italic font-display font-bold text-sun-400">
            ★ Done with care, every time.
          </p>
        </div>
      </div>
    </footer>
  );
}
