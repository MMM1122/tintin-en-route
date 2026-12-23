import type { Metadata } from "next";
import { CipherRoom } from "@/components/environments/CipherRoom";

export const metadata: Metadata = { title: "The cipher room" };

export default function Page() {
  return <CipherRoom />;
}
