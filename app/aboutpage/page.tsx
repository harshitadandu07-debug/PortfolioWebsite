import type { Metadata } from "next";
import About from "@/components/about/About";
import HomeFooter from "@/components/layout/HomeFooter";

export const metadata: Metadata = { title: "About | Harshita's Portfolio" };

export default function AboutPage() {
  return (
    <main>
      <HomeFooter alignToWork={false} contactHeading={["Now that you know a little about me,", "I’d love to get to know you!"]}>
        <About />
      </HomeFooter>
    </main>
  );
}
