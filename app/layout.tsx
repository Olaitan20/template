import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

// ✅ point to fonts inside the app/fonts directory (not public)
const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

export const metadata: Metadata = {
  title: "DNA by Gaza",
  description: "Vibrant nightlife experience in Lagos.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${satoshi.variable} font-satoshi antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  )
}

