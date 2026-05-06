'use client'

import { useEffect, useState, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import ProductCard from '@/components/ProductCard'
import CategoryFilter from '@/components/CategoryFilter'
import LocationFilter from '@/components/LocationFilter'
import AddProductModal from '@/components/AddProductModal'
import SearchBar from '@/components/SearchBar'
import { Product, supabase } from '@/lib/supabase'
import { Sparkles, Loader2, Store } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')
  const [kabupaten, setKabupaten] = useState('')
  const [kecamatan, setKecamatan] = useState('')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [category, kabupaten, kecamatan])

  async function fetchProducts() {
    setLoading(true)
    let query = supabase
      .from('products')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })

    if (category !== 'all') {
      query = query.eq('category', category)
    }
    if (kabupaten) {
      query = query.ilike('kabupaten', `%${kabupaten}%`)
    }
    if (kecamatan) {
      query = query.ilike('kecamatan', `%${kecamatan}%`)
    }

    const { data } = await query
    setProducts(data || [])
    setLoading(false)
  }

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products
    const q = search.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.seller_name.toLowerCase().includes(q) ||
        p.desa.toLowerCase().includes(q)
    )
  }, [products, search])

  const featured = useMemo(
    () => filteredProducts.filter((p) => p.featured).slice(0, 5),
    [filteredProducts]
  )

  async function handleAddProduct(formData: FormData) {
    let imageUrl = ''
    const imageFile = formData.get('image') as File

    if (imageFile && imageFile.size > 0) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}.${fileExt}`
      const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('products')
        .upload(fileName, imageFile)

      if (!uploadError && uploadData) {
        const { data: publicUrl } = supabase.storage.from('products').getPublicUrl(fileName)
        imageUrl = publicUrl.publicUrl
      }
    }

    const newProduct = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: Number(formData.get('price')),
      category: formData.get('category') as string,
      kabupaten: formData.get('kabupaten') as string,
      kecamatan: formData.get('kecamatan') as string,
      desa: formData.get('desa') as string,
      delivery_type: formData.get('delivery_type') as string,
      seller_name: formData.get('seller_name') as string,
      seller_wa: formData.get('seller_wa') as string,
      seller_phone: formData.get('seller_wa') as string,
      image_url: imageUrl,
      status: 'pending',
      featured: false,
    }

    await supabase.from('products').insert([newProduct])
    alert('Produk berhasil dikirim! Menunggu approval admin.')
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onAddClick={() => setShowModal(true)} />

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 flex-1 w-full">
        {/* Hero / Search */}
        <section className="bg-gradient-to-br from-jateng-green to-jateng-dark rounded-2xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Temukan Produk Lokal</h2>
          <p className="text-jateng-light mb-4 text-sm">Dari UMKM terdekat di Jawa Tengah</p>
          <SearchBar value={search} onChange={setSearch} placeholder="Cari makanan, sayur, kerajinan..." />
        </section>

        {/* Featured Section */}
        {featured.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <h2 className="font-bold text-lg">Produk Unggulan Hari Ini</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x scrollbar-hide">
              {featured.map((product) => (
                <div key={product.id} className="w-64 flex-shrink-0 snap-start">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="space-y-3">
          <CategoryFilter selected={category} onSelect={setCategory} />
          <LocationFilter
            kabupaten={kabupaten}
            kecamatan={kecamatan}
            onChange={(kab, kec) => { setKabupaten(kab); setKecamatan(kec) }}
          />
        </section>

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">
              {category === 'all' ? 'Semua Produk' : `Kategori: ${category}`}
            </h2>
            <span className="text-sm text-gray-500">{filteredProducts.length} produk</span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-jateng-green" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <Store className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-lg font-medium">Belum ada produk</p>
              <p className="text-sm">{search ? 'Coba kata kunci lain' : 'Jadilah yang pertama menjual di daerah ini!'}</p>
              {!search && (
                <button onClick={() => setShowModal(true)} className="mt-4 btn-primary">
                  Jual Produk
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Store className="w-6 h-6 text-jateng-green" />
              <div>
                <p className="font-bold text-gray-900">Lapak Jateng</p>
                <p className="text-xs text-gray-500">Produk lokal sekitar kamu</p>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="/" className="hover:text-jateng-green transition-colors">Beranda</Link>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-jateng-green transition-colors">Hubungi Kami</a>
            </div>
            <p className="text-xs text-gray-400">© 2025 Lapak Jateng. Untuk UMKM Jawa Tengah.</p>
          </div>
        </div>
      </footer>

      {/* Floating add button (mobile) */}
      <button
        onClick={() => setShowModal(true)}
        className="md:hidden fixed bottom-6 right-6 bg-jateng-green text-white p-4 rounded-full shadow-lg hover:bg-jateng-dark transition-colors z-40"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
      </button>

      <AddProductModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddProduct}
      />
    </main>
  )
}