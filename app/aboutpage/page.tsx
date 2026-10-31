import type { Metadata } from "next";
import About from "@/components/about/About";
import HomeFooter from "@/components/layout/HomeFooter";

export const metadata: Metadata = { title: "About | Harshita's Portfolio" };

export default function AboutPage() {
  return (
    <main>
      <HomeFooter>
        <About />
      </HomeFooter>
    </main>
  );
}
