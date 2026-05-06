'use client'

import { useEffect, useState } from 'react'
import { supabase, Product } from '@/lib/supabase'
import { formatPrice } from '@/lib/utils'
import { CheckCircle, XCircle, Clock, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')

  useEffect(() => {
    fetchProducts()
  }, [filter])

  async function fetchProducts() {
    setLoading(true)
    let query = supabase.from('products').select('*').order('created_at', { ascending: false })
    if (filter !== 'all') {
      query = query.eq('status', filter)
    }
    const { data } = await query
    setProducts(data || [])
    setLoading(false)
  }

  async function updateStatus(id: string, status: 'approved' | 'rejected') {
    await supabase.from('products').update({ status }).eq('id', id)
    setProducts(products.map((p) => (p.id === id ? { ...p, status } : p)))
  }

  async function toggleFeatured(id: string, featured: boolean) {
    await supabase.from('products').update({ featured }).eq('id', id)
    setProducts(products.map((p) => (p.id === id ? { ...p, featured } : p)))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-jateng-green text-white px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:bg-white/10 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-lg">Admin Approval</h1>
              <p className="text-xs text-jateng-light">Kelola produk di Lapak Jateng</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filter === f
                  ? 'bg-jateng-green text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-jateng-green'
              }`}
            >
              {f === 'all' ? 'Semua' : f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-jateng-green" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Tidak ada produk {filter !== 'all' ? `dengan status ${filter}` : ''}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No Image</div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{product.name}</h3>
                        <p className="text-jateng-green font-bold">{formatPrice(product.price)}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {product.seller_name} • {product.desa}, {product.kecamatan}, {product.kabupaten}
                        </p>
                        <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full capitalize"
                          style={{
                            backgroundColor: product.status === 'approved' ? '#dcfce7' : product.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                            color: product.status === 'approved' ? '#166534' : product.status === 'rejected' ? '#991b1b' : '#92400e',
                          }}>
                          {product.status}
                        </span>
                      </div>
                    </div>

                    {product.status === 'pending' && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => updateStatus(product.id, 'approved')}
                          className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(product.id, 'rejected')}
                          className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    )}

                    {product.status === 'approved' && (
                      <button
                        onClick={() => toggleFeatured(product.id, !product.featured)}
                        className={`mt-3 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                          product.featured
                            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {product.featured ? '⭐ Unggulan' : 'Jadikan Unggulan'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}