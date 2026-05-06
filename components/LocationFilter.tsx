'use client'

import { useState } from 'react'
import { MapPin, ChevronDown } from 'lucide-react'

interface LocationFilterProps {
  kabupaten: string
  kecamatan: string
  onChange: (kab: string, kec: string) => void
}

const kabupatenList = [
  'Semua',
  'Semarang',
  'Kendal',
  'Demak',
  'Kudus',
  'Pati',
  'Jepara',
  'Rembang',
  'Blora',
  'Grobogan',
  'Sragen',
  'Karanganyar',
  'Sukoharjo',
  'Wonogiri',
  'Klaten',
  'Boyolali',
  'Magelang',
  'Temanggung',
  'Wonosobo',
  'Purworejo',
  'Kebumen',
  'Banjarnegara',
  'Purbalingga',
  'Banyumas',
  'Cilacap',
  'Brebes',
  'Tegal',
  'Pemalang',
  'Pekalongan',
  'Batang',
  'Kendal',
]

export default function LocationFilter({ kabupaten, kecamatan, onChange }: LocationFilterProps) {
  const [showKab, setShowKab] = useState(false)

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <div className="relative">
        <button
          onClick={() => setShowKab(!showKab)}
          className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm w-full sm:w-auto"
        >
          <MapPin className="w-4 h-4 text-jateng-green" />
          <span className="flex-1 text-left">{kabupaten || 'Pilih Kabupaten'}</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        
        {showKab && (
          <div className="absolute z-20 mt-1 w-full sm:w-64 max-h-60 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg">
            {kabupatenList.map((kab) => (
              <button
                key={kab}
                onClick={() => { onChange(kab === 'Semua' ? '' : kab, ''); setShowKab(false) }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg"
              >
                {kab}
              </button>
            ))}
          </div>
        )}
      </div>

      {kabupaten && (
        <input
          type="text"
          placeholder="Kecamatan (opsional)"
          value={kecamatan}
          onChange={(e) => onChange(kabupaten, e.target.value)}
          className="border border-gray-200 px-4 py-2 rounded-lg text-sm w-full sm:w-48 focus:outline-none focus:ring-2 focus:ring-jateng-green"
        />
      )}
    </div>
  )
}