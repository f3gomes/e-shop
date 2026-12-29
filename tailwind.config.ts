import type { Config } from "tailwindcss";
import { shopBlack } from "./themes/black";

// Troque aqui para mudar o tema da loja (ex.: shopDefault)
const shopTheme = shopBlack;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      screens: {
        "max-sm": { max: "639px" },
      },
      colors: {
        shop: shopTheme,
      },
      borderColor: {
        DEFAULT: shopTheme.card.border,
      },
      borderRadius: {
        sm: "0.875rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        xl: "1rem",
      },
      boxShadow: {
        sm: "0 1px 0 rgb(0 0 0 / 0.2), 0 8px 24px -16px rgb(0 0 0 / 0.5)",
        md: "0 16px 40px -12px rgb(0 0 0 / 0.5)",
        card: "0 18px 40px -20px rgb(0 0 0 / 0.7)",
      },
      scale: {
        "105": "1.02",
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },

  plugins: [],
};

export default config;
