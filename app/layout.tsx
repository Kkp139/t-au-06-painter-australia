import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrightCoat Painting | Licensed Painter | Melbourne, Victoria",
  description: "BrightCoat Painting — licensed painters in Melbourne and surrounds. Interior and exterior painting, roof painting, commercial painting, deck staining. Free quotes. 5-year paint guarantee.",
  keywords: "painter Melbourne, interior painting Melbourne, exterior painting Melbourne, commercial painter, roof painting Melbourne, deck staining, licensed painter VIC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
