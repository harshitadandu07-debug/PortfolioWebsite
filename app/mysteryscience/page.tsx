import type { Metadata } from "next";
import Story from "@/components/case-study/Story";
import data from "@/content/case-studies/mysteryscience";

export const metadata: Metadata = { title: "Mystery Science | Harshita's Portfolio" };

export default function Page() {
  return <Story data={data} />;
}
