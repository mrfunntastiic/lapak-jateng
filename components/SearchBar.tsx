'use client'

import { Search, X } from 'lucide-react'
import { useState } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = 'Cari produk...' }: SearchBarProps) {
  const [focused, setFocused] = useState(false)

  return (
    <div className={`relative flex items-center bg-white border rounded-xl transition-all ${
      focused ? 'border-jateng-green ring-2 ring-jateng-green/20' : 'border-gray-200'
    }`}>
      <Search className={`w-5 h-5 ml-3 transition-colors ${focused ? 'text-jateng-green' : 'text-gray-400'}`} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="p-1 mr-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  )
}