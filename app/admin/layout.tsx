import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin - Lapak Jateng',
  description: 'Halaman admin untuk approval produk Lapak Jateng',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}