import type { Metadata } from "next";
import { Reflection } from "@/components/journal/Reflection";

export const metadata: Metadata = { title: "How did you think?" };

export default function Page() {
  return <Reflection />;
}
