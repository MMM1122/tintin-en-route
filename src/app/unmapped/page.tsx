import type { Metadata } from "next";
import { Unmapped } from "@/components/environments/Unmapped";

export const metadata: Metadata = { title: "The Unmapped Territory", robots: { index: false } };

export default function Page() {
  return <Unmapped />;
}
