import localFont from "next/font/local";
import { Raleway, Grape_Nuts, Mynerve } from "next/font/google";

export const reckless = localFont({
  variable: "--font-reckless",
  src: [
    { path: "./fonts/reckless-condensed-regular.woff2", weight: "400" },
    { path: "./fonts/reckless-condensed-medium.woff2", weight: "500" },
  ],
});

export const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });
export const grapeNuts = Grape_Nuts({ variable: "--font-grape-nuts", subsets: ["latin"], weight: "400" });

export const mynerve = Mynerve({ variable: "--font-mynerve", subsets: ["latin"], weight: "400" });

export const fontVars = [reckless, raleway, grapeNuts, mynerve]
  .map((f) => f.variable)
  .join(" ");
