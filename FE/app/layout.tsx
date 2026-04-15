import type { Metadata } from "next";
import "./globals.css";
import { LogRocketInit } from "./logrocket-init";

export const metadata: Metadata = {
  title: "Gattaca | A Retro-Futurist Tribute",
  description:
    "A cinematic Next.js tribute to Gattaca, built around ambition, elegance, and retro-futurist atmosphere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans">
        <LogRocketInit />
        {children}
      </body>
    </html>
  );
}
