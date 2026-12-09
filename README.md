# Mobil Uygulama Stüdyosu Web Sayfası

Modern, sürdürülebilir ve Apple ürün tanıtımı estetiğinde geliştirilmiş mobil uygulama vitrini.

## Kullanılan Teknolojiler

- **Next.js 15 (App Router)** — SEO uyumlu dinamik `/apps/[slug]` ve `/notlar/[slug]` sayfaları, `next/og` ile otomatik sosyal paylaşım görselleri.
- **React 19 & TypeScript** — Tip güvenli veri modeli sayesinde yeni uygulama eklerken hata riskini sıfırlar.
- **Tailwind CSS v4** — Yüksek performanslı, sıfır gereksiz CSS üreten modern tasarım sistemi.
- **Motion (Framer Motion v12) & Lenis** — Scroll'a duyarlı (`useScroll`, `useTransform`, `useInView`) animasyonlar, 3D perspektif cihaz eğimi ve ipeksi sayfa kaydırma.
- **QR Kod & Beta Bekleme Listesi** — Masaüstü ziyaretçiler için `qrcode.react` tabanlı indirme modalı ve Resend uyumlu `/api/waitlist` uç noktası.
- **Çerezsiz Analitik** — `@vercel/analytics` ile gizlilik dostu ölçüm.

---

## 1. Marka Adını Değiştirme (Tek Dosyadan)

Web sitenizin adı netleştiğinde yalnızca `src/config/site.ts` dosyasını açıp `name` ve `shortName` alanlarını güncellemeniz yeterlidir. Navbar, Footer, OpenGraph görselleri, tarayıcı sekme başlıkları ve tüm sayfalar anında güncellenir.

## 2. Yeni Uygulama Ekleme

Yeni bir mobil uygulama yayınladığınızda ekstra sayfa tasarlamadan yalnızca `src/data/apps.ts` dosyasındaki `APPS` dizisinin sonuna yeni bir nesne ekleyin:

- Ana sayfadaki **Uygulamalar** kataloğuna ve durum filtresine (`Yayında`, `Beta`, `Geliştiriliyor`) otomatik eklenir.
- `featured: true` yaparsanız **Öne Çıkan Ürünler (Sticky Showcase)** bölümünde yer alır.
- `videoUrl` eklerseniz telefon çerçevesi içinde gerçek uygulama videonuz otomatik oynar; eklemezseniz kod tabanlı interaktif önizleme gösterilir.
- `/apps/<slug>` adresinde kendi tam donanımlı ürün sayfası ve dinamik OpenGraph görseli otomatik oluşur.

## 3. Mühendislik Notları ve Basın Kiti

- **Mühendislik Notları (`/notlar`):** `src/data/notes.ts` dizisine yeni nesne ekleyerek teknik yazılar yayınlayabilirsiniz.
- **Basın Kiti (`/basin-kiti`):** Marka renklerinizi tek tıkla kopyalanabilir olarak ve uygulama kimliklerinizi otomatik listeler.

## 4. Ortam Değişkenleri (Opsiyonel)

Beta bekleme listesinin gerçek e-posta göndermesi için `.env.local` dosyasına ekleyebilirsiniz:

```env
RESEND_API_KEY=re_...
WAITLIST_FROM_EMAIL=beta@alanadiniz.com
```

## 5. Projeyi Çalıştırma

Bilgisayarınızda **Node.js (v20+)** kurulu olmalıdır (`brew install node` veya [nodejs.org](https://nodejs.org)).

```bash
cd studio-showcase
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açarak siteyi görüntüleyebilirsiniz.
