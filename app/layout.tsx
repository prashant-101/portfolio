import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "My Timeline | Prashant Subedi",
  description:
    "Explore my academic journey, robotics, projects, and achievements.",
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