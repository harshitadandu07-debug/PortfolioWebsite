import type { Metadata } from "next";
import BloomCaseStudy from "@/components/case-study/bloom/BloomCaseStudy";

export const metadata: Metadata = {
  title: "Bloom | Harshita's Portfolio",
  description: "Bloom: a tiny companion that helps people pause, breathe and choose for themselves when heartbreak makes them reach for their phone.",
};

export default function Page() {
  return <BloomCaseStudy />;
}
