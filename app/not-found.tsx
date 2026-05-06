import Link from 'next/link'
import { Store } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <Store className="w-16 h-16 text-jateng-green mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Halaman tidak ditemukan</h2>
        <p className="text-gray-500 mb-6">Sepertinya kamu nyasar dari lapak. Ayo balik!</p>
        <Link href="/" className="btn-primary inline-block">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}