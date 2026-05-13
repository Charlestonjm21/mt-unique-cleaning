"use client";

const items = [
  "Residential",
  "Commercial",
  "Office Cleaning",
  "Pressure Washing",
  "Laundry",
  "Trash Removal",
];

export default function Marquee() {
  const loop = [...items, ...items, ...items];

  return (
    <section className="bg-ink text-sun-400 overflow-hidden py-6 border-y-4 border-ink">
      <div className="flex animate-marquee-fast whitespace-nowrap">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center mx-6 lg:mx-10">
            <span className="font-display font-black text-3xl lg:text-5xl uppercase tracking-tight">
              {item}
            </span>
            <svg
              className="ml-6 lg:ml-10"
              width="40"
              height="40"
              viewBox="0 0 40 40"
            >
              <path
                d="M20 5 L24 16 L36 18 L27 26 L30 38 L20 31 L10 38 L13 26 L4 18 L16 16 Z"
                fill="#F4E96B"
              />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}
