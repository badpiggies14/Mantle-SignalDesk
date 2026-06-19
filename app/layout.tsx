import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Mantle SignalDesk",
  description:
    "A source-backed AI research agent for onchain finance briefs, evidence cards, confidence scoring, risk flags, and transparent agent traces.",
  icons: {
    icon: "/brand/mantle-signaldesk-logo.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sora.variable}`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
