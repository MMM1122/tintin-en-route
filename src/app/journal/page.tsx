import type { Metadata } from "next";
import { Journal } from "@/components/journal/Journal";

export const metadata: Metadata = { title: "Expedition journal" };

export default function Page() {
  return <Journal />;
}
