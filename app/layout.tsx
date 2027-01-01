import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Funnel_Display, Funnel_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" })
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" })

const title = "Ravindu Hemachandra: I make messy things make sense"
const description =
  "Ravindu builds apps, websites and the behind-the-scenes bits that keep data tidy. Based in Kelaniya, Sri Lanka."

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } }
export const viewport: Viewport = { themeColor: "#b4c2ff" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
