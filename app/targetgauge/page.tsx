import type { Metadata } from "next";
import Story from "@/components/case-study/Story";
import data from "@/content/case-studies/targetgauge";

export const metadata: Metadata = { title: "Target Gauge | Harshita's Portfolio" };

export default function Page() {
  return <Story data={data} />;
}
