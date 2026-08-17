# QR Menü Sistemi

Kafe ve restoranlar için basit QR menü uygulaması. Vercel'e tek tıkla deploy edilebilir.

## Özellikler

- 📱 Mobil uyumlu müşteri menüsü
- 🔧 Şifre korumalı admin paneli
- 📂 Kategori ve ürün yönetimi
- 👁️ Ürünleri göster/gizle
- 🎨 Tema rengi seçimi
- 💾 Tarayıcı localStorage ile veri saklama (sunucu gerekmez)

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

## Vercel'e Deploy

1. Bu klasörü GitHub'a yükleyin
2. [vercel.com](https://vercel.com) → **New Project** → GitHub reponuzu seçin
3. Build ayarlarına dokunmayın, **Deploy** butonuna tıklayın

Vercel otomatik olarak `vite build` çalıştırır ve `vercel.json` sayesinde yönlendirme doğru çalışır.

## Kullanım

| URL | Açıklama |
|-----|----------|
| `/` | Müşteri menüsü (QR koddan açılan sayfa) |
| `/admin` | Admin paneli girişi |

**Varsayılan admin şifresi:** `admin123`
(Ayarlar > Güvenlik bölümünden değiştirin)

## QR Kod Oluşturma

Deploy ettikten sonra Vercel URL'nizi (örn: `https://kafe-adim.vercel.app`) herhangi bir QR kod oluşturucu siteye yapıştırın:
- [qr-code-generator.com](https://www.qr-code-generator.com)
- [qrcode-monkey.com](https://www.qrcode-monkey.com)

## Notlar

- Veriler tarayıcıda (localStorage) saklanır. Farklı cihazlarda admin girişi yaparsanız veriler senkronize olmaz. Veritabanı entegrasyonu için Supabase/Firebase eklenebilir.
- Ürün görselleri için harici URL kullanın (Cloudinary, ImgBB vb.)
