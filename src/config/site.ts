/**
 * ============================================================================
 * MERKEZİ MARKA, HAKKIMIZDA VE EKİP YAPILANDIRMASI
 * ============================================================================
 * Web sayfanızın adı belli olduğunda SADECE buradaki `name` ve `shortName`
 * alanlarını değiştirmeniz yeterlidir.
 */

export const siteConfig = {
  // Marka adınız belli olduğunda burayı güncelleyin:
  name: "Kolektif.",
  shortName: "Kolektif",
  foundedYear: "2026",
  email: "merhaba@ornekstudio.com",
  githubUrl: "https://github.com",
  xUrl: "https://x.com",
  appStoreDeveloperUrl: "https://apps.apple.com",
  playStoreDeveloperUrl: "https://play.google.com",

  localized: {
    tr: {
      tagline: "Gündelik hayatı sadeleştiren mobil yazılımlar.",
      description:
        "Gereksiz karmaşadan arındırılmış, hızlı ve uzun ömürlü iOS ve Android uygulamaları geliştiren bağımsız bir yazılım ekibiyiz.",
      location: "Türkiye",
      about: {
        eyebrow: "Hakkımızda",
        title: "Birlikte üretmeyi seven bir arkadaş grubuyuz.",
        lead: "Büyük ajansların hiyerarşisi veya yatırımcı baskısı olmadan, gerçekten kendi telefonumuzda kullanmak istediğimiz uygulamaları tasarlayıp kodluyoruz.",
        paragraphs: [
          "Her şey 'Bu işi yapan daha sade, reklamsız ve hızlı bir uygulama neden yok?' sorusuyla başladı. Bugün farklı disiplinlerden gelen dört arkadaş olarak fikirden arayüz tasarımına, native kodlamadan mağaza yayınına kadar tüm süreci kendi içimizde yürütüyoruz.",
          "Bizim için bir uygulamayı yayınlamak bitiş çizgisi değil; kullanıcı geri bildirimleriyle yıllarca yaşayan, her yeni iOS ve Android sürümüne ilk günden uyum sağlayan bir ürün inşa etmenin başlangıcıdır.",
        ],
        highlights: [
          { value: "4", label: "Kurucu Geliştirici & Tasarımcı" },
          { value: "%100", label: "Reklamsız ve Telemetrisiz Odak" },
          { value: "iOS & Android", label: "Native Performans Standardı" },
        ],
        processTitle: "Fikirden Mağazaya Nasıl Çalışıyoruz?",
        processSteps: [
          {
            step: "01",
            title: "Problemi Daraltma",
            description:
              "Her şeye yetmeye çalışan şişkin uygulamalar yerine tek bir problemi kusursuz çözen net bir kapsam belirliyoruz.",
          },
          {
            step: "02",
            title: "Prototip ve Gerçek Cihaz Testi",
            description:
              "Figma'da kalmıyoruz; ilk haftadan itibaren gerçek iPhone ve Android cihazlarda dokunma hissini ve hızı test ediyoruz.",
          },
          {
            step: "03",
            title: "Sürekli Güncelleme",
            description:
              "Yayın sonrası kullanıcı notlarını dinliyor, uygulamaları küçük ama düzenli sürümlerle sürekli canlı tutuyoruz.",
          },
        ],
      },
      team: [
        {
          name: "Kurucu Üye 1",
          role: "iOS & SwiftUI Geliştirme",
          bio: "Native performans, akıcı geçişler ve Apple tasarım ilkeleri üzerine çalışıyor.",
        },
        {
          name: "Kurucu Üye 2",
          role: "Android & Kotlin Geliştirme",
          bio: "Material You uyarlamaları, pil dostu arka plan mimarisi ve yerel veri senkronizasyonu.",
        },
        {
          name: "Kurucu Üye 3",
          role: "Ürün Tasarımı & Arayüz",
          bio: "Tipografi, mikro etkileşimler ve sıfır öğrenme eğrisi sunan ekranlar tasarlıyor.",
        },
        {
          name: "Kurucu Üye 4",
          role: "Backend & Sistem Mimarisi",
          bio: "Düşük gecikmeli API'ler, uçtan uca şifreleme ve ölçeklenebilir bulut altyapısı.",
        },
      ],
    },
    en: {
      tagline: "Mobile software that simplifies everyday life.",
      description:
        "We are an independent software collective building fast, enduring iOS and Android applications stripped of unnecessary clutter.",
      location: "Türkiye",
      about: {
        eyebrow: "About Us",
        title: "A group of friends who love building together.",
        lead: "Without agency hierarchy or investor pressure, we design and engineer the exact apps we genuinely want to use on our own phones.",
        paragraphs: [
          "Everything started with a simple question: 'Why isn't there a cleaner, ad-free, faster app for this?' Today, as four friends across engineering and design, we handle the entire lifecycle in-house—from initial concept and interface craft to native code and store release.",
          "For us, shipping version 1.0 is never the finish line. It is the start of maintaining a living product that evolves with user feedback and adapts to every new iOS and Android release from day one.",
        ],
        highlights: [
          { value: "4", label: "Founding Engineers & Designers" },
          { value: "100%", label: "Ad-Free & Zero-Telemetry Focus" },
          { value: "iOS & Android", label: "Native Performance Standard" },
        ],
        processTitle: "How We Go From Idea to Store",
        processSteps: [
          {
            step: "01",
            title: "Narrowing the Problem",
            description:
              "Instead of bloated all-in-one suites, we define a sharp scope that solves one real problem exceptionally well.",
          },
          {
            step: "02",
            title: "On-Device Prototyping",
            description:
              "We don't stop at static mockups—from week one we test touch feel, haptics, and frame pacing on real devices.",
          },
          {
            step: "03",
            title: "Continuous Craft",
            description:
              "After launch, we listen closely to real-world feedback and keep every app sharp through steady, focused releases.",
          },
        ],
      },
      team: [
        {
          name: "Founding Member 1",
          role: "iOS & SwiftUI Engineering",
          bio: "Focused on native performance, fluid transitions, and Apple Human Interface craft.",
        },
        {
          name: "Founding Member 2",
          role: "Android & Kotlin Engineering",
          bio: "Material You adaptation, battery-conscious background architecture, and local sync.",
        },
        {
          name: "Founding Member 3",
          role: "Product & Interface Design",
          bio: "Crafting typography, micro-interactions, and zero-learning-curve mobile screens.",
        },
        {
          name: "Founding Member 4",
          role: "Backend & Systems Architecture",
          bio: "Low-latency APIs, end-to-end encryption, and resilient cloud infrastructure.",
        },
      ],
    },
  },
} as const;
