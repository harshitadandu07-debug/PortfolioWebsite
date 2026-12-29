import Hero from "@/components/home/Hero";
import ThemeCord from "@/components/home/ThemeCord";
import Projects from "@/components/home/Projects";
import HomeFooter from "@/components/layout/HomeFooter";

export default function Home() {
  return (
    <main>
      <ThemeCord />
      <HomeFooter alignToWork>
        <Hero />
        <Projects />
      </HomeFooter>
    </main>
  );
}
