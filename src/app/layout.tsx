import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TextQL - Stop Querying. Start Asking.",
  description: "TextQL connects to your entire data infrastructure and answers questions in plain English. The agentic data warehouse that never sleeps.",
  keywords: ["data analytics", "AI", "natural language", "SQL", "data warehouse", "business intelligence"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-cream-100 text-forest-900`}
      >
        {children}
      </body>
    </html>
  );
}
