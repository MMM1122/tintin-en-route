import type { Metadata } from "next";
import { Laboratory } from "@/components/environments/Laboratory";

export const metadata: Metadata = { title: "Professor Finch’s laboratory" };

export default function Page() {
  return <Laboratory />;
}
