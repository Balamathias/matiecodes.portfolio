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
  title: "Bala Ladalo Daniel - Senior Frontend Engineer | React, Next.js, React Native",
  description: "Senior Frontend Engineer with 4+ years experience in React, Next.js, TypeScript, and React Native. Building fast, accessible web & mobile apps. Currently exploring iOS mobile development with Swift/SwiftUI.",
  keywords: ["Frontend Developer", "React Developer", "React Native Developer", "Next.js", "TypeScript", "Swift", "Full Stack Developer", "Mobile Developer", "React Native",],
  authors: [{ name: "Bala Ladalo Daniel" }],
  creator: "Bala Ladalo Daniel",
  openGraph: {
    title: "Bala Ladalo Daniel - Senior Frontend Engineer",
    description: "Senior Frontend Engineer specializing in React, Next.js, and React Native. Building exceptional web and mobile experiences.",
    url: "https://ladalo.vercel.app",
    siteName: "Bala Ladalo Daniel Portfolio.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bala Ladalo Daniel - Senior Frontend Engineer",
    description: "Senior Frontend Engineer specializing in React, Next.js, and React Native.",
    creator: "@LadaloDaniel",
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
