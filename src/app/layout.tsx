import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PeopleBase | People operations, made human",
  description: "A simple, self-hosted employee management system.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
