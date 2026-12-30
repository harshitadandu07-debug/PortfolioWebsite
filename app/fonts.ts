import localFont from "next/font/local";
import { Raleway, Mynerve } from "next/font/google";

export const reckless = localFont({
  variable: "--font-reckless",
  adjustFontFallback: "Times New Roman", // a serif stand-in of the same size, so headings don't jump while it loads
  src: [
    { path: "./fonts/reckless-condensed-regular.woff2", weight: "400" },
    { path: "./fonts/reckless-condensed-medium.woff2", weight: "500" },
  ],
});

export const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });

// Only used for small handwritten notes, so it waits until the main text is in.
export const mynerve = Mynerve({ variable: "--font-mynerve", subsets: ["latin"], weight: "400", preload: false });

export const fontVars = [reckless, raleway, mynerve]
  .map((f) => f.variable)
  .join(" ");
