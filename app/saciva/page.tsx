import type { Metadata } from "next";
import Story from "@/components/case-study/Story";
import data from "@/content/case-studies/saciva";

export const metadata: Metadata = { title: "Saciva | Harshita's Portfolio" };

export default function Page() {
  return <Story data={data} />;
}
