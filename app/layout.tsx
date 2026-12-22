import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalkidan Getachew | Full-Stack Engineer",
  description:
    "Kalkidan Getachew, full-stack engineer in Addis Ababa. Calm on the surface, chaos underneath: Flutter, NestJS, Next.js, Django. Builder of Universal Cast.",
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
