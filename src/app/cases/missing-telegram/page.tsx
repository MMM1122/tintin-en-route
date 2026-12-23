import type { Metadata } from "next";
import { MissingTelegram } from "@/components/investigation/MissingTelegram";

export const metadata: Metadata = { title: "The Missing Telegram", description: "Case 001. A telegram has disappeared from a locked compartment on the midnight train." };

export default function Page() {
  return <MissingTelegram />;
}
