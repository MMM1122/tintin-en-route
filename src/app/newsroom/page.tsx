import type { Metadata } from "next";
import { Newsroom } from "@/components/environments/Newsroom";

export const metadata: Metadata = { title: "The Newsroom" };

export default function Page() {
  return <Newsroom />;
}
