import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobLens — AI-powered job search",
  description:
    "Find your next role with AI-generated job listings tailored to your filters.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1c2d6e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
