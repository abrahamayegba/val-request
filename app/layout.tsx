import type { Metadata } from 'next'

import './globals.css'


export const metadata: Metadata = {
  title: 'Marissa\'s Valentine',
  description: 'Created by Abraham Ayegba for Marissa on Valentine\'s Day 2024',
  generator: 'Abraham Ayegba',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
