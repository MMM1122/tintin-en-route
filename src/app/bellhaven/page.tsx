import type { Metadata } from "next";
import { Bellhaven } from "@/components/environments/Bellhaven";

export const metadata: Metadata = { title: "Bellhaven" };

export default function Page() {
  return <Bellhaven />;
}
