# 🏪 Lapak Jateng

Marketplace PWA untuk produk lokal UMKM Jawa Tengah.

## Fitur

- 📦 Daftar produk: Makanan, Sembako, Sayur, Jasa, Kerajinan
- 📍 Filter lokasi: Kabupaten, Kecamatan, Desa
- 💬 Tombol WhatsApp langsung ke penjual
- ⭐ Produk unggulan harian
- ✅ Admin approval anti-spam
- 🚚 Delivery: Ongkir / Ambil Sendiri / COD
- 📱 PWA — bisa install ke layar HP

## Tech Stack

- Next.js 14 + React + TypeScript
- Tailwind CSS
- Supabase (Database + Auth + Storage)
- PWA (Manifest + Service Worker)

## Setup

### 1. Install dependencies

```bash
cd lapak-jateng
npm install
```

### 2. Konfigurasi Supabase

1. Buat project di [supabase.com](https://supabase.com)
2. Buat tabel `products`:

```sql
create table products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price integer not null,
  category text not null,
  image_url text,
  seller_name text not null,
  seller_phone text,
  seller_wa text not null,
  kabupaten text not null,
  kecamatan text not null,
  desa text not null,
  delivery_type text not null default 'ambil',
  status text not null default 'pending',
  featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Buat storage bucket 'products'
-- Set bucket policy: public read, authenticated write
```

3. Buat file `.env.local` di root project:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Jalankan

```bash
npm run dev
```

Buka http://localhost:3000

### 4. Build PWA

```bash
npm run build
```

Output di folder `dist/`. Deploy ke Vercel/Netlify/static hosting.

## Deploy ke Vercel

1. Push ke GitHub
2. Import di [vercel.com](https://vercel.com)
3. Add Environment Variables
4. Deploy!

## Lisensi

MIT - Gratis untuk UMKM lokal Jawa Tengah ❤️
