import type { Metadata } from 'next'
import './globals.css'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Lã Ngọc Chiến - Bio Link',
  description: 'Frontend Developer • Web Enthusiast',
  keywords: ['bio', 'links', 'portfolio', 'frontend', 'developer'],
  authors: [{ name: 'Lã Ngọc Chiến' }],
  openGraph: {
    title: 'Lã Ngọc Chiến - Bio Link',
    description: 'Frontend Developer • Web Enthusiast',
    type: 'website',
    locale: 'vi_VN',
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#8B5CF6" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-700 to-blue-800 text-white">
        {children}
      </body>
    </html>
  )
}
