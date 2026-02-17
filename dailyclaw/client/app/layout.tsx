import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DailyClaw - Personal AI Memory Hub',
  description: 'Capture, organize, and create content from your daily life with AI-powered memory management',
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
