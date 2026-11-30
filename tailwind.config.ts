import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#000000",
        cloud: "#f5f3ee",
        ink: "#121214",
        haze: "rgb(245 243 238 / 0.56)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Epilogue"', "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;