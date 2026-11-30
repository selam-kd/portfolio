import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selam Ararsa — Full Stack Developer",
  description:
    "Full stack developer building product-focused web and AI applications. Selected work and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
