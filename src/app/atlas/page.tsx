import type { Metadata } from "next";
import { Atlas } from "@/components/environments/Atlas";

export const metadata: Metadata = { title: "The Uncharted World" };

export default function Page() {
  return <Atlas />;
}
