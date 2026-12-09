import type { Locale } from "@/config/translations";

export interface LocalizedNoteContent {
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
}

export interface EngineeringNote extends LocalizedNoteContent {
  slug: string;
  appSlug?: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  en?: Partial<LocalizedNoteContent>;
}

/**
 * ============================================================================
 * MÜHENDİSLİK & SÜRÜM GÜNLÜĞÜ (/notlar)
 * ============================================================================
 */
export const NOTES: EngineeringNote[] = [
  {
    slug: "sifir-telemetri-yerel-sifreleme",
    title: "Kasa'da Neden Bulut Yerine SQLCipher ile Yerel Şifreleme Seçtik?",
    category: "Mimari",
    date: "24 Kasım 2026",
    readTime: "4 dk okuma",
    summary:
      "Finansal veriyi sunucularımızda tutmak yerine cihaz içi şifreli veritabanı ve sıfır gecikmeli yerel okuma mimarisine nasıl geçtik.",
    appSlug: "kasa-mobil",
    content: [
      "Bir finans uygulaması geliştirirken ilk karar vermeniz gereken nokta verinin nerede yaşayacağıdır. Çoğu modern uygulama kullanıcıdan zorunlu hesap açmasını ister ve tüm harcamaları kendi sunucularına taşır.",
      "Biz Kasa'da tam tersi bir yol izledik. Harcama girerken internet bağlantısı beklemek istemedik; uçakta, metroda veya yurt dışında uygulamanın anında açılıp 16 milisaniyenin altında yanıt vermesi gerekiyordu.",
      "SQLCipher ile cihazın Secure Enclave / Keystore anahtarına bağlı 256-bit AES şifreleme kurduk. Böylece hem kullanıcı verisi sunucularımıza hiç uğramıyor hem de cihaz yedeklemeleri bile okunamaz halde kalıyor.",
    ],
    codeSnippet: {
      language: "swift",
      code: `let key = try SecureEnclaveStore.fetchOrCreateDatabaseKey()
var config = Configuration()
config.prepareDatabase { db in
  try db.usePassphrase(key)
}`,
    },
    en: {
      title: "Why We Chose Local SQLCipher Encryption Over Cloud Storage in Kasa",
      category: "Architecture",
      date: "November 24, 2026",
      readTime: "4 min read",
      summary:
        "How we designed an on-device encrypted database with sub-16ms reads instead of storing personal financial records on remote servers.",
      content: [
        "When building a personal finance app, the first architectural decision is where user data lives. Most modern apps force account creation and stream every transaction to a remote backend.",
        "In Kasa, we took the opposite route. We never wanted users waiting on a network request to log an expense—whether on a flight, underground, or abroad, the app had to respond in under 16 milliseconds.",
        "Using SQLCipher tied to the device's Secure Enclave / Keystore key, we enabled 256-bit AES encryption locally. Your financial records never touch our servers, and even raw device backups remain unreadable.",
      ],
    },
  },
  {
    slug: "dynamic-island-60fps-animasyon",
    title: "Dynamic Island ve Live Activities İçin Pil Dostu Güncelleme Stratejisi",
    category: "iOS & SwiftUI",
    date: "12 Ekim 2026",
    readTime: "3 dk okuma",
    summary:
      "Odak uygulamasında zamanlayıcıyı her saniye push etmek yerine sistem saatine senkronize Text(timerInterval:) kullanımıyla pil tüketimini sıfıra yaklaştırdık.",
    appSlug: "odak-saati",
    content: [
      "Live Activities ilk çıktığında birçok geliştirici geri sayımı güncellemek için her saniye yeni ActivityKit state'i tetikledi. Bu yaklaşım hem iOS bütçe limitlerine takılıyor hem de arka planda gereksiz pil tüketiyor.",
      "Odak 2.1 sürümünde zamanlayıcıyı başlangıç ve bitiş zaman damgalarıyla tek seferde sistemin kendi render motoruna devrettik. Uygulama arka planda tamamen uyurken bile kilit ekranı 60 FPS akıcılıkla geri sayıyor.",
    ],
    en: {
      title: "Battery-Friendly Live Activities & Dynamic Island Updates",
      category: "iOS & SwiftUI",
      date: "October 12, 2026",
      readTime: "3 min read",
      summary:
        "How delegating countdown rendering to Text(timerInterval:) in Odak eliminated background wakeups while maintaining 60 FPS.",
      content: [
        "When Live Activities first launched, many developers pushed a new ActivityKit state every single second. That quickly hits iOS update budgets and drains battery in the background.",
        "In Odak 2.1, we hand off start and end timestamps once to the system's native render engine. Even while the app sleeps in the background, the lock screen counts down smoothly at 60 FPS.",
      ],
    },
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return NOTES.find((note) => note.slug === slug);
}

export function getLocalizedNote(
  note: EngineeringNote,
  locale: Locale
): EngineeringNote {
  if (locale === "tr" || !note.en) return note;
  return {
    ...note,
    ...note.en,
  };
}
