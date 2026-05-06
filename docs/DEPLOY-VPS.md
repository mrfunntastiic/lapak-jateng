# 🖥️ Deploy Lapak Jateng ke VPS (Ubuntu + Nginx)

Panduan deploy PWA ke VPS sendiri dengan domain + SSL gratis.

## Requirements VPS

- Ubuntu 20.04/22.04/24.04
- RAM 1GB+ (buat Nginx + Node.js build)
- Domain atau subdomain (bisa dari Cloudflare gratis)

---

## Step 1: Setup VPS (Ubuntu)

SSH ke VPS kamu:

```bash
ssh user@your-vps-ip
```

Install dependencies:

```bash
sudo apt update && sudo apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx git

# Check versi
node -v   # v20.x.x
npm -v    # 10.x.x
nginx -v
```

---

## Step 2: Clone & Build Project

```bash
# Buat folder project
sudo mkdir -p /var/www/lapak-jateng
sudo chown -R $USER:$USER /var/www/lapak-jateng

# Clone repo (atau upload via SFTP/SCP)
cd /var/www/lapak-jateng
git clone https://github.com/yourusername/lapak-jateng.git .
# ATAU upload file project ke /var/www/lapak-jateng/

# Install dependencies & build
cd /var/www/lapak-jateng
npm install

# Buat .env.local
nano .env.local
# Isi:
# NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Build static
npm run build
```

Output build ada di folder `dist/`.

---

## Step 3: Setup Nginx

```bash
sudo nano /etc/nginx/sites-available/lapak-jateng
```

Paste config ini (ganti `your-domain.com`):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name your-domain.com www.your-domain.com;
    root /var/www/lapak-jateng/dist;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/rss+xml application/atom+xml image/svg+xml;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # PWA manifest & service worker (no cache)
    location ~* (manifest\.json|sw\.js)$ {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Pragma "no-cache";
        expires 0;
    }

    # SPA routing (Next.js static export)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/lapak-jateng /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Step 4: SSL dengan Certbot (Let's Encrypt) 🔒

```bash
sudo apt install -y certbot python3-certbot-nginx

# Ganti dengan domain kamu
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto renew check
sudo certbot renew --dry-run
```

---

## Step 5: Update Supabase (CORS & Auth)

1. Buka Supabase Dashboard → Authentication → URL Configuration
2. Tambah:
   - Site URL: `https://your-domain.com`
   - Redirect URLs: `https://your-domain.com/**`

3. Buka Storage → Buckets → `products` → Policies
   - Pastikan public read allowed dari domain VPS kamu.

---

## Step 6: Test PWA Install 📱

1. Buka `https://your-domain.com` di Chrome Android
2. Kalau ada popup "Add to Home Screen", PWA berhasil!
3. Kalau tidak:
   - Buka Chrome DevTools → Application → Manifest (check icon & name)
   - Application → Service Workers (harus aktif)
   - Lighthouse audit untuk PWA checklist

---

## Auto Deploy (GitHub Actions ke VPS)

Buat file `.github/workflows/deploy.yml` di repo:

```yaml
name: Deploy to VPS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy via SSH
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_KEY }}
          script: |
            cd /var/www/lapak-jateng
            git pull origin main
            npm install
            npm run build
            sudo systemctl restart nginx
```

Tambah secrets di GitHub Settings → Secrets and variables → Actions:
- `VPS_HOST` = IP VPS kamu
- `VPS_USER` = username SSH
- `VPS_KEY` = private key SSH

---

## Troubleshooting

### 404 saat refresh halaman /admin
Pastikan ada `try_files $uri $uri/ /index.html;` di Nginx config.

### Gambar tidak muncul
Cek Supabase Storage bucket `products` sudah public dan CORS policy benar.

### PWA tidak bisa install
- Pastikan `manifest.json` accessible di `/manifest.json`
- Pastikan `sw.js` registered (check DevTools → Application)
- Icon harus PNG valid (bukan placeholder).

### Permission denied saat build
```bash
sudo chown -R $USER:$USER /var/www/lapak-jateng
```

---

## 🎉 Selesai!

Sekarang Lapak Jateng kamu live di VPS dengan:
- ✅ Domain sendiri
- ✅ SSL/HTTPS (pamanjeng)
- ✅ PWA bisa install ke layar HP
- ✅ Gampang dishare lewat WhatsApp

Update code? Push ke GitHub → auto deploy ke VPS! 🚀
