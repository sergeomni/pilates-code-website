import type { Metadata } from "next"
import { Suspense } from "react"
import "@fontsource/jost/300.css"
import "@fontsource/jost/400.css"
import "@fontsource/jost/500.css"
import "@fontsource/manrope/500.css"
import "@fontsource/manrope/600.css"
import "./globals.css"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { YandexMetrika } from "@/components/yandex-metrika"

export const metadata: Metadata = {
  title: "PILATES CODE",
  description: "Расшифруй Код Своего Тела",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      style={
        {
          "--font-sans": '"Jost", system-ui, sans-serif',
          "--font-serif": '"Manrope", system-ui, sans-serif',
        } as React.CSSProperties
      }
      suppressHydrationWarning
    >
      <body>
        <Suspense fallback={null}>
          <YandexMetrika />
        </Suspense>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}