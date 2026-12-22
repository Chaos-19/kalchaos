import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalkidan Getachew | Full-Stack Engineer",
  description:
    "Kalkidan Getachew, full-stack engineer in Addis Ababa. Builder of Universal Cast, a casting platform live in East Africa.",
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
