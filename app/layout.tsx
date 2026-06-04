import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "700", "900"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "PropIndia – Find Your Dream Property",
  description: "Discover premium residential and commercial properties across India. Verified listings, expert guidance, and end-to-end support.",
  keywords: "real estate, property, buy, rent, india, apartment, villa, commercial",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} min-h-screen bg-background text-foreground antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
