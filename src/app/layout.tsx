import type { Metadata } from "next";
import "./globals.css";
import "./hero.css";

export const metadata: Metadata = {
  title: "AI Board Member — Hero",
  description:
    "Walk into every meeting knowing nothing was missed. Confident, defensible decisions with an AI Board Member that prepares you, challenges assumptions, and ensures follow-through.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
