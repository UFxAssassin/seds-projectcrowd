import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SEDS ProjectCrowd",
    template: "%s · SEDS ProjectCrowd",
  },
  description:
    "Fund the next generation of space technology. SEDS ProjectCrowd connects student engineering teams at BITS Pilani Hyderabad with supporters who believe in student-built aerospace systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
