import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vectorize.in"),
  alternates: { canonical: "/" },
  title: "Vectorize | Developer-First AI Gateway Infrastructure",
  description:
    "Vectorize is a powerful, production-ready AI gateway. Access Gemini AI strictly through a simple API with round-robin load balancing, rate limiting, and zero configuration.",
  keywords: ["AI Gateway", "Gemini API", "LLM Infrastructure", "Developer Tools", "AI Load Balancing", "Vectorize"],
  authors: [{ name: "Tirup Mehta", url: "https://vectorize.in" }],
  creator: "Tirup Mehta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.vectorize.in",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vectorize",
    description: "Vectorize is a powerful, production-ready AI gateway. Access Gemini AI strictly through a simple API with round-robin load balancing, rate limiting, and zero configuration.",
    url: "https://www.vectorize.in",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    creator: {
      "@type": "Person",
      name: "Tirup Mehta",
      url: "https://www.vectorize.in",
    },
  }

  return (
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-2MXKTWENT4" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-2MXKTWENT4');
          `}
        </Script>
      </body>
    </html>
  )
}
