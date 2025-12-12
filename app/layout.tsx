import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

import { Onest } from "next/font/google"

import { profile, skills } from "@/data/profile"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { PersonJsonLd } from "@/components/person-jsonld"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { VercelAnalytics } from "@/components/vercel-analytics"

const onest = Onest({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-onest",
})

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: `${profile.name} — Portfolio`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  keywords: Array.from(new Set(skills.flatMap((g) => g.items))),
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: "/",
    title: `${profile.name} — Portfolio`,
    description: profile.summary,
    images: [{ url: "/og", width: 1200, height: 630, alt: `${profile.name} — Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Portfolio`,
    description: profile.summary,
    images: ["/og"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${onest.variable} font-sans antialiased overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-black focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <div className="min-h-dvh bg-background text-foreground">
            <SiteHeader />
            <main id="content">{children}</main>
            <SiteFooter />
          </div>
          <PersonJsonLd />
          <Toaster />
          <VercelAnalytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
