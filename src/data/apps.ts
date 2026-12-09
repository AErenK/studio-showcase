import type { Locale } from "@/config/translations";

export type AppStatus = "live" | "beta" | "in-development";
export type Platform = "iOS" | "Android";

export interface AppFeature {
  title: string;
  description: string;
  metric?: string;
}

export interface AppChangelogItem {
  version: string;
  date: string;
  notes: string[];
}

export interface AppScreenshotItem {
  title: string;
  caption: string;
  focusMetric: string;
}

export interface AppMockupScreen {
  headerLabel: string;
  mainValue: string;
  subLabel: string;
  accentHex: string;
  rows: {
    title: string;
    subtitle: string;
    value: string;
  }[];
  chartBars: number[];
}

export interface LocalizedAppContent {
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string[];
  specs: { label: string; value: string }[];
  screenshots?: AppScreenshotItem[];
  features: AppFeature[];
  changelog: AppChangelogItem[];
  mockup: AppMockupScreen;
}

export interface MobileApp extends LocalizedAppContent {
  slug: string;
  status: AppStatus;
  releaseYear: string;
  version: string;
  platforms: Platform[];
  accentColor: string;
  featured: boolean;
  appStoreUrl?: string;
  playStoreUrl?: string;
  videoUrl?: string;
  techStack: string[];
  en?: Partial<LocalizedAppContent>;
}

/**
 * ============================================================================
 * UYGULAMA KATALOĞU (YENİ UYGULAMA EKLEME MERKEZİ)
 * ============================================================================
 * Yeni bir uygulama eklemek için aşağıdaki `APPS` dizisinin sonuna bir nesne
 * eklemeniz yeterlidir. İngilizce görünüm için `en` alanını doldurabilirsiniz.
 */
export const APPS: MobileApp[] = [
  {
    slug: "kasa-mobil",
    name: "Kasa",
    category: "Kişisel Finans",
    tagline: "Harcamalarını karmaşık tablolar olmadan takip et.",
    shortDescription:
      "Gelir, gider ve nakit akışını saniyeler içinde kaydeden, tamamen çevrimdışı çalışabilen sade finans asistanı.",
    fullDescription: [
      "Kişisel finans uygulamalarının çoğu sizi banka entegrasyonları, reklamlar ve bitmeyen grafiklerle yorar. Kasa, tek bir soruya net yanıt vermek için tasarlandı: Şu an ne durumdayım?",
      "Uygulamayı açtığınız anda günlük harcama limitinizi, sabit giderlerinizin ay içindeki dağılımını ve birikim hedeflerinizi tek ekranda görürsünüz. Verileriniz cihazınızda şifreli olarak saklanır; internet bağlantısı olmadan da tam hızda çalışır.",
    ],
    status: "live",
    releaseYear: "2026",
    version: "1.4.2",
    platforms: ["iOS", "Android"],
    accentColor: "#34C759",
    featured: true,
    appStoreUrl: "https://apps.apple.com",
    playStoreUrl: "https://play.google.com",
    techStack: ["SwiftUI", "Kotlin Multiplatform", "SQLCipher", "WidgetKit"],
    specs: [
      { label: "Boyut", value: "18.4 MB" },
      { label: "Gereksinim", value: "iOS 17+ / Android 12+" },
      { label: "Gizlilik", value: "Sıfır Telemetri, Yerel Şifreleme" },
      { label: "Diller", value: "Türkçe, İngilizce" },
    ],
    screenshots: [
      {
        title: "Günlük Akış",
        caption: "Tek bakışta kalan günlük limit ve son işlemler",
        focusMetric: "₺24.850",
      },
      {
        title: "Kategori Dağılımı",
        caption: "Otomatik gruplanan sabit ve değişken giderler",
        focusMetric: "%68 Sağlıklı",
      },
      {
        title: "Kilit Ekranı Widget",
        caption: "Uygulamayı açmadan anlık bakiye kontrolü",
        focusMetric: "6 Boyut",
      },
    ],
    features: [
      {
        title: "Tek Dokunuşla Gider Girişi",
        description:
          "Akıllı kategori tahmini sayesinde tutarı yazıp onaylamanız iki saniyeden kısa sürer.",
        metric: "< 2 sn",
      },
      {
        title: "Kilit Ekranı Araç Takımları",
        description:
          "Uygulamayı açmadan kalan haftalık bütçenizi doğrudan ana ve kilit ekranından takip edin.",
        metric: "6 Widget",
      },
      {
        title: "Çoklu Para Birimi & Kur",
        description:
          "TL, USD ve EUR hesaplarınızı tek bir net varlık özetinde otomatik kur çevrimiyle görün.",
        metric: "Anlık Kur",
      },
      {
        title: "CSV & PDF Dışa Aktarım",
        description:
          "Ay sonu raporlarınızı tek dokunuşla temiz bir PDF özetine veya hesap tablosuna dönüştürün.",
        metric: "Tek Tık",
      },
    ],
    changelog: [
      {
        version: "1.4.2",
        date: "Kasım 2026",
        notes: [
          "Tekrarlayan abonelikler için yaklaşan ödeme bildirimi eklendi.",
          "iOS 18 koyu simge ve renkli ana ekran desteği tamamlandı.",
          "Büyük veri setlerinde arama hızı %40 iyileştirildi.",
        ],
      },
      {
        version: "1.3.0",
        date: "Eylül 2026",
        notes: [
          "Çoklu cüzdan ve kredi kartı kesim tarihi takibi eklendi.",
          "Yüz tanıma (Face ID / Biyometrik) uygulama kilidi getirildi.",
        ],
      },
    ],
    mockup: {
      headerLabel: "Aralık Özeti",
      mainValue: "₺24.850",
      subLabel: "Kalan Aylık Bütçe · %68 Sağlıklı",
      accentHex: "#34C759",
      rows: [
        { title: "Market & Gıda", subtitle: "Bugün, 14:20", value: "-₺640" },
        { title: "Sabit Faturalar", subtitle: "Otomatik Ödeme", value: "-₺1.890" },
        { title: "Tasarruf Hedefi", subtitle: "Acil Durum Fonu", value: "+₺5.000" },
      ],
      chartBars: [35, 58, 42, 75, 48, 88, 62],
    },
    en: {
      category: "Personal Finance",
      tagline: "Track your spending without bloated spreadsheets.",
      shortDescription:
        "An offline-first, minimalist finance companion that logs income, expenses, and cash flow in seconds.",
      fullDescription: [
        "Most personal finance apps overwhelm you with bank sync popups, ads, and endless charts. Kasa was built to answer one question clearly: Where do I stand right now?",
        "The moment you open the app, you see your daily spending limit, fixed recurring bills, and savings goals on a single screen. Your data stays encrypted on your device and works at full speed offline.",
      ],
      specs: [
        { label: "Size", value: "18.4 MB" },
        { label: "Requirements", value: "iOS 17+ / Android 12+" },
        { label: "Privacy", value: "Zero Telemetry, Local Encryption" },
        { label: "Languages", value: "Turkish, English" },
      ],
      screenshots: [
        {
          title: "Daily Flow",
          caption: "Remaining daily limit and recent transactions at a glance",
          focusMetric: "$1,420",
        },
        {
          title: "Category Breakdown",
          caption: "Automatically grouped fixed and variable expenses",
          focusMetric: "68% Healthy",
        },
        {
          title: "Lock Screen Widgets",
          caption: "Instant balance check without opening the app",
          focusMetric: "6 Sizes",
        },
      ],
      features: [
        {
          title: "One-Tap Expense Entry",
          description:
            "Smart category prediction lets you type an amount and confirm in under two seconds.",
          metric: "< 2s",
        },
        {
          title: "Lock Screen Widgets",
          description:
            "Keep an eye on your remaining weekly budget right from your home or lock screen.",
          metric: "6 Widgets",
        },
        {
          title: "Multi-Currency & FX",
          description:
            "View TRY, USD, and EUR accounts in one unified net-worth summary with automatic conversion.",
          metric: "Live FX",
        },
        {
          title: "CSV & PDF Export",
          description:
            "Turn your monthly reports into a clean PDF summary or spreadsheet in a single tap.",
          metric: "One Tap",
        },
      ],
      changelog: [
        {
          version: "1.4.2",
          date: "November 2026",
          notes: [
            "Added upcoming payment reminders for recurring subscriptions.",
            "Completed iOS 18 dark & tinted home screen icon support.",
            "Improved search performance by 40% on large transaction histories.",
          ],
        },
        {
          version: "1.3.0",
          date: "September 2026",
          notes: [
            "Added multi-wallet and credit card statement cycle tracking.",
            "Introduced Face ID / Biometric app lock.",
          ],
        },
      ],
      mockup: {
        headerLabel: "December Summary",
        mainValue: "$1,420",
        subLabel: "Remaining Monthly Budget · 68% Healthy",
        accentHex: "#34C759",
        rows: [
          { title: "Groceries", subtitle: "Today, 14:20", value: "-$42" },
          { title: "Fixed Bills", subtitle: "Auto-Pay", value: "-$128" },
          { title: "Savings Goal", subtitle: "Emergency Fund", value: "+$350" },
        ],
        chartBars: [35, 58, 42, 75, 48, 88, 62],
      },
    },
  },
  {
    slug: "odak-saati",
    name: "Odak",
    category: "Üretkenlik",
    tagline: "Dikkat dağınıklığını sessize alan derin çalışma zamanlayıcısı.",
    shortDescription:
      "Bildirim gürültüsü olmadan çalışma blokları oluşturan, haptik geri bildirimli minimalist odaklanma aracı.",
    fullDescription: [
      "Odak, çalışma masanızda telefonunuzu elinize alma dürtüsünü azaltmak için geliştirildi. Oyunlaştırma tuzakları, sanal ağaçlar veya karmaşık görev listeleri yerine yalnızca akış durumunuzu koruyan hassas bir zamanlayıcı sunar.",
      "Dinamik Ada (Dynamic Island) ve Canlı Etkinlikler ile kalan süreyi her an zarif bir çizgi olarak takip edebilir, seans sonunda odak verimliliğinizi haftalık ritminizle karşılaştırabilirsiniz.",
    ],
    status: "live",
    releaseYear: "2026",
    version: "2.1.0",
    platforms: ["iOS"],
    accentColor: "#0A84FF",
    featured: true,
    appStoreUrl: "https://apps.apple.com",
    techStack: ["SwiftUI", "ActivityKit", "CoreHaptics", "CloudKit"],
    specs: [
      { label: "Boyut", value: "11.2 MB" },
      { label: "Gereksinim", value: "iOS 17.0 ve üzeri" },
      { label: "Senkronizasyon", value: "iCloud Özel Veritabanı" },
      { label: "Diller", value: "Türkçe, İngilizce, Almanca" },
    ],
    screenshots: [
      {
        title: "Dynamic Island",
        caption: "Kilit ekranında minimal geri sayım çizgisi",
        focusMetric: "42:18",
      },
      {
        title: "StandBy Masa Modu",
        caption: "Şarj standında tam ekran yatay saat",
        focusMetric: "60 FPS",
      },
      {
        title: "Haftalık Ritim",
        caption: "En verimli odak saatlerinin analizi",
        focusMetric: "18.5 sa",
      },
    ],
    features: [
      {
        title: "Canlı Etkinlikler & Dynamic Island",
        description:
          "Kilit ekranında ve üst çentikte sıfır dikkat dağıtan, minimalist süre göstergesi.",
        metric: "60 FPS",
      },
      {
        title: "Doğal Ses Katmanları",
        description:
          "İnternetsiz çalışan yağmur, kütüphane uğultusu ve analog saat tiktak sesleri.",
        metric: "Lossless",
      },
      {
        title: "Akıllı Mola Ritimleri",
        description:
          "50/10 veya klasik 25/5 döngülerini çalışma yoğunluğunuza göre otomatik ayarlar.",
        metric: "Esnek",
      },
      {
        title: "Haftalık Derinlik Analizi",
        description:
          "Günün hangi saatlerinde en uzun kesintisiz blokları tamamladığınızı keşfedin.",
        metric: "Görsel Rapor",
      },
    ],
    changelog: [
      {
        version: "2.1.0",
        date: "Ekim 2026",
        notes: [
          "StandBy modu için tam ekran yatay masa saati tasarımı eklendi.",
          "iCloud senkronizasyon gecikmesi ortadan kaldırıldı.",
        ],
      },
    ],
    mockup: {
      headerLabel: "Derin Çalışma · Blok 2",
      mainValue: "42:18",
      subLabel: "Hedef: 50 dk · Rahatsız Etme Açık",
      accentHex: "#0A84FF",
      rows: [
        { title: "Arayüz Tasarımı", subtitle: "Tamamlandı", value: "50 dk" },
        { title: "API Entegrasyonu", subtitle: "Devam Ediyor", value: "42 dk" },
        { title: "Kod İnceleme", subtitle: "Sıradaki", value: "25 dk" },
      ],
      chartBars: [60, 82, 95, 70, 88, 50, 92],
    },
    en: {
      category: "Productivity",
      tagline: "A deep-work timer that silences digital distraction.",
      shortDescription:
        "A minimalist focus timer with subtle haptic feedback that structures work blocks without notification noise.",
      fullDescription: [
        "Odak was designed to curb the urge to pick up your phone at your desk. Instead of gamification gimmicks, virtual trees, or cluttered to-do lists, it offers a precision timer built strictly to protect your flow state.",
        "With Dynamic Island and Live Activities, you can glance at remaining time as a quiet progress line and review your weekly deep-work rhythm afterward.",
      ],
      specs: [
        { label: "Size", value: "11.2 MB" },
        { label: "Requirements", value: "iOS 17.0 and later" },
        { label: "Sync", value: "iCloud Private Database" },
        { label: "Languages", value: "Turkish, English, German" },
      ],
      screenshots: [
        {
          title: "Dynamic Island",
          caption: "Minimal countdown line on the lock screen",
          focusMetric: "42:18",
        },
        {
          title: "StandBy Desk Mode",
          caption: "Full-screen horizontal desk clock while charging",
          focusMetric: "60 FPS",
        },
        {
          title: "Weekly Rhythm",
          caption: "Analysis of your most productive focus hours",
          focusMetric: "18.5 hrs",
        },
      ],
      features: [
        {
          title: "Live Activities & Dynamic Island",
          description:
            "Zero-distraction countdown indicator integrated seamlessly into the lock screen.",
          metric: "60 FPS",
        },
        {
          title: "Ambient Soundscapes",
          description:
            "Offline rain, quiet library ambience, and subtle analog clock ticks.",
          metric: "Lossless",
        },
        {
          title: "Adaptive Break Cadence",
          description:
            "Automatically tunes 50/10 or classic 25/5 cycles based on session intensity.",
          metric: "Flexible",
        },
        {
          title: "Weekly Depth Insights",
          description:
            "Discover which hours of the day yield your longest uninterrupted blocks.",
          metric: "Visual Report",
        },
      ],
      changelog: [
        {
          version: "2.1.0",
          date: "October 2026",
          notes: [
            "Added full-screen landscape desk clock for StandBy mode.",
            "Eliminated iCloud sync latency across devices.",
          ],
        },
      ],
      mockup: {
        headerLabel: "Deep Work · Block 2",
        mainValue: "42:18",
        subLabel: "Target: 50 min · Focus Mode Active",
        accentHex: "#0A84FF",
        rows: [
          { title: "Interface Design", subtitle: "Completed", value: "50 min" },
          { title: "API Integration", subtitle: "In Progress", value: "42 min" },
          { title: "Code Review", subtitle: "Up Next", value: "25 min" },
        ],
        chartBars: [60, 82, 95, 70, 88, 50, 92],
      },
    },
  },
  {
    slug: "rota-notlari",
    name: "Rota",
    category: "Seyahat & Arşiv",
    tagline: "Gittiğin şehirleri ve gizli durakları harita üzerinde biriktir.",
    shortDescription:
      "Sosyal medya gürültüsü olmadan kendi kişisel mekan rehberinizi oluşturmanızı sağlayan görsel keşif defteri.",
    fullDescription: [
      "Beğendiğiniz kahvecileri, sessiz çalışma noktalarını veya bir seyahatte tesadüfen bulduğunuz sokakları ekran görüntülerinin arasında kaybetmeyin.",
      "Rota, yalnızca sizin ve seçtiğiniz yakın arkadaşlarınızın görebildiği özel harita koleksiyonları oluşturur. Çevrimdışı önbellekleme sayesinde yurt dışında internetiniz olmasa bile kayıtlı noktalarınıza ulaşabilirsiniz.",
    ],
    status: "beta",
    releaseYear: "2026",
    version: "0.9.4 (Beta)",
    platforms: ["iOS", "Android"],
    accentColor: "#FF9F0A",
    featured: true,
    techStack: ["React Native", "Mapbox SDK", "MMKV", "Supabase"],
    specs: [
      { label: "Boyut", value: "26.0 MB" },
      { label: "Gereksinim", value: "iOS 16+ / Android 11+" },
      { label: "Harita Motoru", value: "Vektörel Çevrimdışı Önbellek" },
      { label: "Durum", value: "TestFlight & Açık Beta" },
    ],
    screenshots: [
      {
        title: "Şehir Koleksiyonu",
        caption: "Kişisel notlar ve etiketlerle mekan arşivi",
        focusMetric: "38 Mekan",
      },
      {
        title: "Ortak Harita",
        caption: "Arkadaş grubuyla eş zamanlı seyahat planı",
        focusMetric: "Anlık Sync",
      },
      {
        title: "Çevrimdışı Paket",
        caption: "İnternetsiz çalışan vektörel şehir haritası",
        focusMetric: "Offline",
      },
    ],
    features: [
      {
        title: "Özel Şehir Koleksiyonları",
        description:
          "Her şehir için ayrı katmanlar oluşturun, fotoğraf ve kısa notlar ekleyin.",
        metric: "Sınırsız",
      },
      {
        title: "Arkadaşlarla Ortak Harita",
        description:
          "Seyahat planladığınız ekiple aynı harita üzerinde eş zamanlı mekan işaretleyin.",
        metric: "Anlık",
      },
      {
        title: "Çevrimdışı Rota Paketi",
        description:
          "Yola çıkmadan önce tek dokunuşla seçili bölgenin harita ve notlarını indirin.",
        metric: "Offline",
      },
    ],
    changelog: [
      {
        version: "0.9.4",
        date: "Aralık 2026",
        notes: [
          "TestFlight üzerinden yeni davet bağlantıları açıldı.",
          "Apple Haritalar ve Google Maps'ten doğrudan konum paylaşma eklendi.",
        ],
      },
    ],
    mockup: {
      headerLabel: "İstanbul · Favori Duraklar",
      mainValue: "38 Mekan",
      subLabel: "12 Kahve · 9 Çalışma · 17 Yemek",
      accentHex: "#FF9F0A",
      rows: [
        { title: "Moda Sahil Kütüphane", subtitle: "Sessiz Çalışma", value: "4.9 ★" },
        { title: "Karaköy Espresso Bar", subtitle: "Hızlı İnternet", value: "4.8 ★" },
        { title: "Kuzguncuk Fırını", subtitle: "Sabah Kahvaltısı", value: "4.7 ★" },
      ],
      chartBars: [45, 70, 65, 90, 80, 74, 96],
    },
    en: {
      category: "Travel & Archive",
      tagline: "Collect the cities you visit and hidden spots on your own map.",
      shortDescription:
        "A visual discovery journal for building your private place guide without social media noise.",
      fullDescription: [
        "Stop losing your favorite coffee shops, quiet study corners, or hidden alleys inside a sea of camera roll screenshots.",
        "Rota lets you curate private map collections visible only to you and close friends. Offline caching ensures your saved spots stay accessible abroad even without mobile data.",
      ],
      specs: [
        { label: "Size", value: "26.0 MB" },
        { label: "Requirements", value: "iOS 16+ / Android 11+" },
        { label: "Map Engine", value: "Vector Offline Cache" },
        { label: "Status", value: "TestFlight & Open Beta" },
      ],
      screenshots: [
        {
          title: "City Collections",
          caption: "Place archive with personal notes and tags",
          focusMetric: "38 Places",
        },
        {
          title: "Shared Map",
          caption: "Real-time trip planning with your friend group",
          focusMetric: "Live Sync",
        },
        {
          title: "Offline Pack",
          caption: "Vector city map that works without internet",
          focusMetric: "Offline",
        },
      ],
      features: [
        {
          title: "Private City Collections",
          description:
            "Create dedicated layers for each city with photos and quick personal notes.",
          metric: "Unlimited",
        },
        {
          title: "Shared Group Maps",
          description:
            "Pin spots together in real time with friends planning the same trip.",
          metric: "Real-time",
        },
        {
          title: "Offline Route Packs",
          description:
            "Download map tiles and notes for your destination in one tap before flying.",
          metric: "Offline",
        },
      ],
      changelog: [
        {
          version: "0.9.4",
          date: "December 2026",
          notes: [
            "Opened new TestFlight invite slots.",
            "Added direct location sharing from Apple Maps and Google Maps.",
          ],
        },
      ],
      mockup: {
        headerLabel: "Istanbul · Favorite Spots",
        mainValue: "38 Places",
        subLabel: "12 Coffee · 9 Work · 17 Food",
        accentHex: "#FF9F0A",
        rows: [
          { title: "Moda Coastal Library", subtitle: "Quiet Work", value: "4.9 ★" },
          { title: "Karakoy Espresso Bar", subtitle: "Fast Wi-Fi", value: "4.8 ★" },
          { title: "Kuzguncuk Bakery", subtitle: "Morning Spot", value: "4.7 ★" },
        ],
        chartBars: [45, 70, 65, 90, 80, 74, 96],
      },
    },
  },
];

export const STATUS_LABELS_BY_LOCALE: Record<Locale, Record<AppStatus, string>> =
  {
    tr: {
      live: "Yayında",
      beta: "Beta",
      "in-development": "Geliştiriliyor",
    },
    en: {
      live: "Live",
      beta: "Beta",
      "in-development": "In Development",
    },
  };

export const STATUS_LABELS = STATUS_LABELS_BY_LOCALE.tr;

export function getAppBySlug(slug: string): MobileApp | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getLocalizedApp(app: MobileApp, locale: Locale): MobileApp {
  if (locale === "tr" || !app.en) return app;
  return {
    ...app,
    ...app.en,
    specs: app.en.specs ?? app.specs,
    screenshots: app.en.screenshots ?? app.screenshots,
    features: app.en.features ?? app.features,
    changelog: app.en.changelog ?? app.changelog,
    mockup: app.en.mockup ?? app.mockup,
  };
}
