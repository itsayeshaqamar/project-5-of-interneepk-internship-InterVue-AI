import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: "#FFF5F2",
          100: "#FFEBE5",
          200: "#FFD6CB",
          300: "#FFB3A1",
          400: "#FF876B",
          500: "#FF5C38",
          600: "#E6411F",
          700: "#C02D0E",
          800: "#9A250E",
          900: "#7E2312",
        },
        brand: {
          dark: "#12141D",
          muted: "#656B8A",
          lightBg: "#FAF8F5",
          accentYellow: "#FFF8E7",
          accentGreen: "#EBFBEE",
          accentBlue: "#EDF5FF",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        glass: "0 20px 40px -15px rgba(0, 0, 0, 0.05), 0 0 15px 0 rgba(255, 92, 56, 0.05)",
        card: "0 10px 30px rgba(0,0,0,0.04)",
        glow: "0 0 25px rgba(255, 92, 56, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
