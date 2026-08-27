import "./globals.css"
import type { Metadata } from "next"
import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import Navigation from "./components/Navigation"
import Footer from "./components/Footer"

export const metadata: Metadata = {
  title: {
    default: "Dobos Denis-Mihai - Computer science student",
    template: "%s - Dobos Denis-Mihai",
  },
  description:
    "Personal site of Dobos Denis-Mihai, a computer science student in Iași building small tools and web apps.",
  openGraph: {
    title: "Dobos Denis-Mihai",
    description: "Computer science student in Iași. Projects, CV and what I do away from the keyboard.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="flex min-h-[100dvh] flex-col font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-grid" />
          <div
            aria-hidden
            className="grain pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay"
          />
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
