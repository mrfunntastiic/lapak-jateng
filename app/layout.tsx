import type { Metadata, Viewport } from 'next'
import './globals.css'
import PWAProvider from '@/components/PWAProvider'

export const metadata: Metadata = {
  title: 'Lapak Jateng - Jual Beli Produk Lokal',
  description: 'Marketplace produk lokal UMKM Jawa Tengah. Makanan, sembako, sayur, jasa, dan kerajinan dari penjual sekitar kamu.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#2D6A4F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="antialiased">
        <PWAProvider>
          {children}
        </PWAProvider>
      </body>
    </html>
  )
}