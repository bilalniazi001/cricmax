import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CricMax - Live Cricket Scores & Updates",
  description: "Your ultimate destination for live cricket scores, match updates, news, and statistics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0f] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
