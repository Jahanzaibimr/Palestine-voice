import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Palestine Voice — Demand a Ceasefire',
  description: 'Email world leaders directly. Demand an immediate ceasefire in Gaza.',
  openGraph: {
    title: 'Palestine Voice — Demand a Ceasefire',
    description: 'Email world leaders directly. Demand an immediate ceasefire in Gaza.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
