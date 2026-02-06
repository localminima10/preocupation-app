import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Preocupation App",
  description: "Capture worries, separate facts, and act with clarity."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
