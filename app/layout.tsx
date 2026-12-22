import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casting Call: Kalkidan Getachew | Full-Stack Engineer",
  description:
    "Casting call for a full-stack engineer: Kalkidan Getachew, Addis Ababa. Sole developer of Universal Cast, live on web and Google Play.",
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
