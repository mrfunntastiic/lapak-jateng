'use client'

import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ups! Ada yang salah</h2>
        <p className="text-gray-500 mb-6">Lapak kita lagi bermasalah nih. Coba muat ulang ya.</p>
        <button onClick={() => reset()} className="btn-primary">
          Coba Lagi
        </button>
      </div>
    </div>
  )
}