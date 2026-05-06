'use client'

import { useState } from 'react'
import { Store, Menu, X, PlusCircle } from 'lucide-react'
import Link from 'next/link'

interface NavbarProps {
  onAddClick: () => void
}

export default function Navbar({ onAddClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-jateng-green text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Store className="w-7 h-7" />
            <div>
              <h1 className="font-bold text-lg leading-tight">Lapak Jateng</h1>
              <p className="text-xs text-jateng-light">Produk lokal sekitar kamu</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={onAddClick} className="btn-primary flex items-center gap-2 text-sm">
              <PlusCircle className="w-4 h-4" />
              Jual Produk
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-white/20 pt-3">
            <button 
              onClick={() => { onAddClick(); setMenuOpen(false) }}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              Jual Produk
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}