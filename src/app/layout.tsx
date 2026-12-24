import type { Metadata } from "next";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "@fontsource/commissioner/400.css";
import "@fontsource/commissioner/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coy — Discover",
  description: "A private crush-matching discovery experience for Coy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-surface-low text-ink">{children}</body>
    </html>
  );
}
