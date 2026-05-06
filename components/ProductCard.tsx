'use client'

import { Product } from '@/lib/supabase'
import { formatPrice, generateWAUrl } from '@/lib/utils'
import { MapPin, Phone, Star, Truck, HandCoins, Package } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const deliveryIcons = {
    ongkir: <Truck className="w-3 h-3" />,
    ambil: <Package className="w-3 h-3" />,
    cod: <HandCoins className="w-3 h-3" />,
  }

  const deliveryLabels = {
    ongkir: 'Ongkir',
    ambil: 'Ambil',
    cod: 'COD',
  }

  const waUrl = generateWAUrl(
    product.seller_wa,
    `Halo ${product.seller_name}, saya tertarik dengan produk *${product.name}* di Lapak Jateng.`
  )

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Package className="w-12 h-12" />
          </div>
        )}
        {product.featured && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Unggulan
          </span>
        )}
        <span className="absolute top-2 right-2 bg-jateng-green/90 text-white text-xs px-2 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>
      
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
        <p className="text-jateng-green font-bold mt-1">{formatPrice(product.price)}</p>
        
        <div className="flex items-center gap-1 mt-2 text-gray-500 text-xs">
          <MapPin className="w-3 h-3" />
          <span className="line-clamp-1">{product.desa}, {product.kecamatan}</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
            {deliveryIcons[product.delivery_type]}
            {deliveryLabels[product.delivery_type]}
          </span>
        </div>

        <a 
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 rounded-lg transition-colors"
        >
          <Phone className="w-4 h-4" />
          Chat WhatsApp
        </a>
      </div>
    </div>
  )
}