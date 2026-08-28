import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Storefront Legal Compliance", description: "Germanized for WooCommerce makes a German store legally compliant." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
