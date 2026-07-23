import type { Config } from "tailwindcss";

/**
 * Chai Sutta Bar brand theme.
 * Modern premium cafe identity: deep green, warm cream/white, and dark accents.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand green (cafe / tea leaf).
        brand: {
          50: "#eefaf1",
          100: "#d6f2dd",
          200: "#aee4bf",
          300: "#78d09a",
          400: "#43b573",
          500: "#1f9857",
          600: "#137a46",
          700: "#0f613a",
          800: "#104d30",
          900: "#0d3f29",
          950: "#052316",
        },
        // Warm accent (chai / terracotta) for CTAs & highlights.
        accent: {
          50: "#fdf6ed",
          100: "#f9e7cd",
          200: "#f2cc96",
          300: "#eaab5e",
          400: "#e38f38",
          500: "#d97316",
          600: "#c05a11",
          700: "#a04312",
          800: "#823614",
          900: "#6c2e14",
        },
        cream: "#faf7f0",
        ink: "#0f1a14",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 26, 20, 0.18)",
        glow: "0 0 40px -8px rgba(31, 152, 87, 0.45)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
