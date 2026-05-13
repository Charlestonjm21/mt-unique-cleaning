import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pulled directly from the flyer
        sun: {
          50: "#FEFCE8",
          100: "#FDF8C7",
          300: "#F8EB7B",
          400: "#F4E96B", // primary brand yellow
          500: "#E8D945",
          600: "#C9B928",
        },
        teal: {
          50: "#EEF5F3",
          100: "#D7E6E2",
          400: "#7BA89E", // primary brand teal
          500: "#5F8F85",
          600: "#4A7670",
          700: "#3A5C58",
          800: "#28403D",
          900: "#1A2A28",
        },
        ink: {
          DEFAULT: "#1F1F1A",
          soft: "#3A3A33",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 18s linear infinite",
        "wobble": "wobble 6s ease-in-out infinite",
        "float": "float 5s ease-in-out infinite",
        "marquee-fast": "marquee 25s linear infinite",
      },
      keyframes: {
        wobble: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
