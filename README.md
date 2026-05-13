# M & T Unique Cleaning — Website (v2: Sticker Edition)

A bold, playful website for M & T Unique Cleaning LLC. Brand colors and services pulled directly from her flyer.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Design Direction

- **Colors:** Soft yellow (#F4E96B) + dusty teal (#7BA89E) + ink black — exact palette from her flyer
- **Typography:** Bricolage Grotesque (display, chunky modern sans) + Inter (body)
- **Aesthetic:** Sticker/badge style with hard offset shadows, rotated tags, blob shapes, and lots of micro-motion
- **Logo:** Recreated as inline SVG (teal circle + yellow house silhouette)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for Production

```bash
npm run build
npm run start
```

## Sections

1. **Navbar** — sticky pill nav with logo wobble on hover
2. **Hero** — massive type, floating "FREE QUOTES" star sticker, animated blobs, rating card
3. **Marquee** — scrolling services strip with stars
4. **Services** — 6 sticker cards (Residential, Commercial, Office, Pressure Washing, Laundry, Trash Removal) — all from her flyer
5. **About** — teal background, rotating logo, animated stat badges, "promise" stickers
6. **Service Area** — animated city pills, hover to straighten
7. **Testimonials** — **draggable** carousel on dark background
8. **Quote** — sticker-style form with sticky-note rotation
9. **Footer** — clean dark with logo

## Things to Update

### 1. Testimonials (`components/Testimonials.tsx`)
5 placeholder reviews covering each service category. Replace with real reviews from her Yelp/Facebook as they come in.

### 2. Contact Form (`components/Quote.tsx`)
Currently logs to console. To make it send emails when your aunt has email set up:

**Formspree (easiest, free):**
1. Sign up at formspree.io
2. Create a form, get the endpoint
3. In `Quote.tsx`, replace `handleSubmit` with:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(form),
  });
  setSubmitted(true);
};
```

### 3. Logo (`components/Logo.tsx`)
Hand-built SVG based on her flyer. If she has a higher-res original, swap it in.

### 4. Service Area
12 Triad cities listed; edit `components/ServiceArea.tsx` to add or remove.

## Deployment

Push to GitHub, import at Vercel, deploy. Done in 2 minutes.

## What's Different from v1

v1 was a refined editorial design (warm cream + forest green, serif typography). This v2 is a complete pivot: playful sticker aesthetic, her actual brand colors (yellow + teal), bold chunky sans-serif type, and includes all 6 of her actual services from the flyer (added pressure washing, laundry, and trash removal — dropped Airbnb/move-out/deep clean which weren't on the flyer).
