import type { Metadata } from "next";
import { Cabinet } from "@/components/environments/Cabinet";

export const metadata: Metadata = { title: "Mystery files" };

export default function Page() {
  return <Cabinet />;
}
