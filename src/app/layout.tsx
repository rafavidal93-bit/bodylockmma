import type { Metadata } from "next";
import "./globals.css";
import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Body Lock MMA — Fighters, rankings, and the business of MMA",
  description:
    "The reference for MMA news, fighter stats, rankings, rising talent, gear, and the community that follows it all.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head></head>
      <body className="font-body bg-bg-page text-text-primary">
        <Ticker />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
