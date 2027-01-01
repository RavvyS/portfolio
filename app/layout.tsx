import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Hanken_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" })

const title = "Ravindu Hemachandra: I make messy things make sense"
const description =
  "Ravindu builds apps, websites and the behind-the-scenes bits that keep data tidy. Based in Kelaniya, Sri Lanka."

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } }
export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
