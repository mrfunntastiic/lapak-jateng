import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Fallback dummy client untuk build tanpa env (static export)
function createDummyClient() {
  return {
    from: () => ({
      select: () => ({ eq: () => ({ order: () => Promise.resolve({ data: [] }) }) }),
      insert: () => Promise.resolve({}),
      update: () => ({ eq: () => Promise.resolve({}) }),
    }),
    storage: {
      from: () => ({
        upload: () => Promise.resolve({ data: null, error: null }),
        getPublicUrl: () => ({ publicUrl: '' }),
      }),
    },
  } as any
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createDummyClient()

// Warning saat development
if (typeof window !== 'undefined' && (!supabaseUrl || !supabaseAnonKey)) {
  console.warn('[Lapak Jateng] Supabase env belum di-set. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local')
}

// Types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'makanan' | 'sembako' | 'sayur' | 'jasa' | 'kerajinan'
  image_url: string
  seller_name: string
  seller_phone: string
  seller_wa: string
  kabupaten: string
  kecamatan: string
  desa: string
  delivery_type: 'ongkir' | 'ambil' | 'cod'
  status: 'pending' | 'approved' | 'rejected'
  featured: boolean
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
}

export interface Location {
  id: string
  kabupaten: string
  kecamatan: string
  desa: string
}