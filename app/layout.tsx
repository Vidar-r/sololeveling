import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Solo Leveling Dashboard',
  description: 'Player Status Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}

