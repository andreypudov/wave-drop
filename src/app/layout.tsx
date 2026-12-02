import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WaveDrop",
  description: "Transfer data between devices through light and sound.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
