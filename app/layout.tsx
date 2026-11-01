import type React from "react";
import type { Metadata } from "next";
import { Quicksand, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PortfolioThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/react"

// Load Quicksand for body text
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
});

// Load Inter for headings
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ravindu Hemachandra | Software Engineer",
  description:
    "Associate Software Engineer building full-stack web applications, mobile experiences, and data solutions. Explore projects, professional experience, and technical writing.",
  icons: {
    icon: "https://auywayc9wlk0qvk2.public.blob.vercel-storage.com/file-BaXiIMwT4zcH7SZIKu4FnAmqRQglyH.svg",
    shortcut:
      "https://auywayc9wlk0qvk2.public.blob.vercel-storage.com/file-BaXiIMwT4zcH7SZIKu4FnAmqRQglyH.svg",
    apple:
      "https://auywayc9wlk0qvk2.public.blob.vercel-storage.com/file-BaXiIMwT4zcH7SZIKu4FnAmqRQglyH.svg",
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${quicksand.variable} ${inter.variable}`}>
        <PortfolioThemeProvider>
          {children}
          <Toaster />
        </PortfolioThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
