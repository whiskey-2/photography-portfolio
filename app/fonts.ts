import { Inter, Fraunces } from "next/font/google";

// `display: 'swap'` is the next/font default; paints don't block on font load.
// Bound as CSS variables so Tailwind can reference them via `var(--font-*)`.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});
