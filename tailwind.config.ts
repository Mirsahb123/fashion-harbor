import type {Config} from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {extend: {colors: {brand: "#0EA5E9"}}},
  plugins: [],
} satisfies Config;