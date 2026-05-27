import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradingIntel",
  description: "Stock and options trading intelligence dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
