import type { Metadata } from "next";
import "./globals.css";
import { fontVars } from "./fonts";
import Nav from "@/components/layout/Nav";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harshitadandu.com"),
  title: "Harshita's Portfolio",
  openGraph: {
    type: "website",
    url: "https://www.harshitadandu.com/",
    title: "Harshita's Portfolio",
    // Link-preview card. Chat and social apps cache it by URL, so give a new picture a new file name.
    images: [{ url: "/images/shared/og-image-2026.png", width: 1200, height: 630, alt: "Hi, I’m Harshita. I turn data into meaning, tell stories through interfaces, and build systems that scale." }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
