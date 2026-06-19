import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jeevikaa Shri G N | Technical Consultant & Full Stack Developer",
  description: "Portfolio of Jeevikaa Shri G N, Technical Consultant specializing in full stack development, enterprise system integrations, and AI-powered workflows.",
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
