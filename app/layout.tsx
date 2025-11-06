import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discipline Doctrine | A Self-Help Companion",
  description:
    "An interactive self-help book exploring discipline, focus, rules, and the pillars of success."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="gradient-bg min-h-screen text-slate-900">
        {children}
      </body>
    </html>
  );
}
