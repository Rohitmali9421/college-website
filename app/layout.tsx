import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "D.Y. Patil College",
  description: "Excellence in Education and Research",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrHbxrzDTwiOlGkCNOLuMuQD5pu9t4SqTLw&s",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrHbxrzDTwiOlGkCNOLuMuQD5pu9t4SqTLw&s",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrHbxrzDTwiOlGkCNOLuMuQD5pu9t4SqTLw&s",
        type: "image/svg+xml",
      },
    ],
    apple: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrHbxrzDTwiOlGkCNOLuMuQD5pu9t4SqTLw&s",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
