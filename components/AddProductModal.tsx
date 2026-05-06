'use client'

import { useState } from 'react'
import { X, Upload, Phone } from 'lucide-react'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: FormData) => Promise<void>
}

export default function AddProductModal({ isOpen, onClose, onSubmit }: AddProductModalProps) {
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  if (!isOpen) return null

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    await onSubmit(formData)
    setLoading(false)
    onClose()
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Jual Produk</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama Produk *</label>
            <input name="name" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Contoh: Gudeg Mercon Bu Tinah" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Deskripsi</label>
            <textarea name="description" rows={3} className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Deskripsikan produk kamu..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Harga (Rp) *</label>
              <input name="price" type="number" required min="0" className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="25000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kategori *</label>
              <select name="category" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none">
                <option value="makanan">Makanan</option>
                <option value="sembako">Sembako</option>
                <option value="sayur">Sayur</option>
                <option value="jasa">Jasa</option>
                <option value="kerajinan">Kerajinan</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-sm font-medium mb-1">Kabupaten *</label>
              <input name="kabupaten" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Semarang" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kecamatan *</label>
              <input name="kecamatan" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Ungaran" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Desa *</label>
              <input name="desa" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Genuk" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Delivery *</label>
            <div className="flex gap-3">
              {['ongkir', 'ambil', 'cod'].map((type) => (
                <label key={type} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" name="delivery_type" value={type} defaultChecked={type === 'ambil'} className="accent-jateng-green" />
                  <span className="text-sm capitalize">{type === 'ongkir' ? 'Ongkir' : type === 'ambil' ? 'Ambil' : 'COD'}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nama Penjual *</label>
              <input name="seller_name" required className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="Pak Budi" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">WhatsApp *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="seller_wa" required className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-jateng-green outline-none" placeholder="08123456789" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Foto Produk</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-jateng-green transition-colors">
              {preview ? (
                <img src={preview} alt="Preview" className="mx-auto h-32 object-cover rounded" />
              ) : (
                <Upload className="mx-auto w-8 h-8 text-gray-400 mb-2" />
              )}
              <input name="image" type="file" accept="image/*" onChange={handleImageChange} className="text-sm w-full" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full btn-primary py-3 disabled:opacity-50">
            {loading ? 'Mengirim...' : 'Kirim untuk Approval'}
          </button>
          <p className="text-xs text-gray-500 text-center">Produk akan ditampilkan setelah disetujui admin.</p>
        </form>
      </div>
    </div>
  )
}