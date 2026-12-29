import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";
import { fontVars } from "./fonts";
import Nav from "@/components/layout/Nav";
import MusicPlayer from "@/components/layout/MusicPlayer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harshitadandu.com"),
  title: "Harshita's Portfolio",
  openGraph: {
    type: "website",
    url: "https://www.harshitadandu.com/",
    title: "Harshita's Portfolio",
    images: [{ url: "/images/shared/og-image-2026-12.png", width: 1200, height: 630, alt: "Hi, I’m Harshita. I turn data into meaning, tell stories through interfaces, and build systems that scale." }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <MusicPlayer>
          <Nav />
          {children}
        </MusicPlayer>
        <Analytics />
      </body>
    </html>
  );
}
