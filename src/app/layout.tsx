import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bala Mathias - Senior Fullstack Engineer | React, Next.js, Django Developer",
  description: "Senior Fullstack Engineer with 5+ years experience in React, Next.js, TypeScript, and Django. Building fast, accessible web & mobile apps. Currently exploring Solana blockchain development.",
  keywords: ["Frontend Developer", "React Developer", "Next.js", "TypeScript", "Django", "Full Stack Developer", "Mobile Developer", "React Native", "Solana", "Blockchain"],
  authors: [{ name: "Bala Mathias" }],
  creator: "Bala Mathias",
  openGraph: {
    title: "Bala Mathias - Senior Fullstack Engineer",
    description: "Senior Fullstack Engineer specializing in React, Next.js, and Django. Building exceptional web and mobile experiences.",
    url: "https://matiecodes.dev",
    siteName: "Bala Mathias Portfolio.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bala Mathias - Senior Fullstack Engineer",
    description: "Senior Fullstack Engineer specializing in React, Next.js, and Django.",
    creator: "@matiecodes",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
