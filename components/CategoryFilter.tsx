'use client'

import { cn } from '@/lib/utils'
import { UtensilsCrossed, ShoppingBasket, Leaf, Wrench, Palette } from 'lucide-react'

const categories = [
  { id: 'all', name: 'Semua', icon: null },
  { id: 'makanan', name: 'Makanan', icon: UtensilsCrossed },
  { id: 'sembako', name: 'Sembako', icon: ShoppingBasket },
  { id: 'sayur', name: 'Sayur', icon: Leaf },
  { id: 'jasa', name: 'Jasa', icon: Wrench },
  { id: 'kerajinan', name: 'Kerajinan', icon: Palette },
]

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={cn(
            'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
            selected === cat.id
              ? 'bg-jateng-green text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-jateng-green hover:text-jateng-green'
          )}
        >
          {cat.icon && <cat.icon className="w-4 h-4" />}
          {cat.name}
        </button>
      ))}
    </div>
  )
}