import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vectorize | Developer-First AI Gateway Infrastructure",
  description:
    "Vectorize is a powerful, production-ready AI gateway. Access Gemini AI strictly through a simple API with round-robin load balancing, rate limiting, and zero configuration.",
  keywords: ["AI Gateway", "Gemini API", "LLM Infrastructure", "Developer Tools", "AI Load Balancing", "Vectorize"],
  authors: [{ name: "Tirup Mehta", url: "https://vectorize.in" }],
  creator: "Tirup Mehta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vectorize.in",
    title: "Vectorize | Developer-First AI Gateway",
    description: "Production-ready AI gateway for managing LLM APIs.",
    siteName: "Vectorize",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vectorize | Developer-First AI Gateway",
    description: "Production-ready AI gateway for managing LLM APIs.",
    creator: "@TirupMehta",
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
