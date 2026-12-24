import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/ui/Shell";
import { hand, sans, title, type } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "The World Is a Clue", template: "%s · The World Is a Clue" },
  description: "An illustrated mystery to walk around in. Bring a notebook and be prepared to be wrong.",
  icons: { icon: "/icons/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#172638", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${title.variable} ${sans.variable} ${type.variable} ${hand.variable}`}>
      <body>
        <Shell>{children}</Shell>
        {/* Counts page views. Only Vercel serves the script, so other hosts and local builds leave it out. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
