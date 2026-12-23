import type { Metadata } from "next";
import { Observatory } from "@/components/environments/Observatory";

export const metadata: Metadata = { title: "The Whispering Observatory", description: "Something on Mount Aldric whispers every night at nine. Everyone is certain of the cause." };

export default function Page() {
  return <Observatory />;
}
