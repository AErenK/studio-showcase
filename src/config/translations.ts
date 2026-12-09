export type Locale = "tr" | "en";

export const UI_STRINGS = {
  tr: {
    nav: {
      apps: "Uygulamalar",
      showcase: "Vitrin",
      about: "Hakkımızda",
      philosophy: "Yaklaşımımız",
      notes: "Notlar",
      team: "Ekip",
      contact: "İletişime Geç",
    },
    hero: {
      badge: "Bağımsız Mobil Yazılım Kolektifi",
      titleLine1: "Karmaşadan uzak.",
      titleMuted: "Gerçekten kullanılan",
      titleEnd: "uygulamalar.",
      ctaPrimary: "Uygulamaları Keşfet",
      ctaSecondary: "Hikayemizi Oku",
    },
    showcase: {
      eyebrow: "Öne Çıkan Ürünler",
      title: "Her pikselinde amaç olan arayüzler.",
      inspect: "Detaylı İncele",
    },
    catalog: {
      eyebrow: "Katalog",
      title: "Tüm Uygulamalarımız",
      subtitle:
        "Geliştirdiğimiz tüm mobil yazılımları buradan inceleyebilir, teknik özelliklerine ve sürüm geçmişine ulaşabilirsiniz.",
      empty: "Bu kategoride henüz yayınlanmış bir uygulama bulunmuyor.",
      filters: {
        all: "Tümü",
        live: "Yayında",
        beta: "Beta",
        "in-development": "Geliştiriliyor",
      },
    },
    about: {
      readMore: "Hikayemizin Tamamını Oku",
      backHome: "Ana Sayfaya Dön",
      meetTeam: "Ekiple Tanış",
    },
    philosophy: {
      eyebrow: "Mühendislik Yaklaşımımız",
      titleLine1: "Az ama öz.",
      titleMuted: "Uzun ömürlü yazılımlar.",
      subtitle:
        "Güncel mobil teknolojileri yalnızca trend olduğu için değil, kullanıcıya daha sessiz, daha hızlı ve daha güvenilir bir deneyim sunmak için takip ediyoruz.",
      items: [
        {
          number: "01",
          title: "Native Hız ve Akıcılık",
          description:
            "Ekranlar arasında takılmayan, 60/120 Hz yenileme hızlarına saygı duyan ve cihazın donanımını verimli kullanan bir mühendislik.",
        },
        {
          number: "02",
          title: "Veri Gizliliği Varsayılandır",
          description:
            "Kullanıcı verisini reklam ağlarına satmıyoruz. Mümkün olan her yerde yerel şifreleme ve cihaz içi işlemeyi tercih ediyoruz.",
        },
        {
          number: "03",
          title: "Süreklilik ve Bakım",
          description:
            "Bir uygulamayı yayınlamak bizim için başlangıçtır. Yeni işletim sistemi sürümlerine ilk günden uyum sağlayan yaşayan ürünler geliştiriyoruz.",
        },
        {
          number: "04",
          title: "Sadelik Bir Eksiltme İşidir",
          description:
            "Her yeni özellik eklemeden önce 'Bunu kaldırırsak ürün daha mı net olur?' diye soruyoruz. Yalnızca gerçekten gerekenler kalıyor.",
        },
      ],
    },
    team: {
      eyebrow: "Ekip",
      title: "Birlikte üreten bir arkadaş grubu.",
      subtitle:
        "Büyük ajans hiyerarşileri olmadan, fikirden yayına kadar her satır kodun ve her pikselin sorumluluğunu doğrudan üstleniyoruz.",
      ctaTitle: "Bir fikriniz veya geri bildiriminiz mi var?",
      ctaSubtitle:
        "Uygulamalarımız hakkında görüş bildirmek, beta testlerine katılmak veya iş birliği için bize doğrudan yazabilirsiniz.",
      ctaButton: "E-posta Gönder",
    },
    appDetail: {
      backToApps: "Tüm Uygulamalara Dön",
      appStoreBtn: "App Store'da İncele",
      playStoreBtn: "Google Play'de İncele",
      darkMode: "Koyu Mod",
      lightMode: "Açık Mod",
      screenshotsTitle: "Arayüz Kesitleri",
      featuresTitle: "Öne Çıkan Özellikler",
      changelogTitle: "Sürüm Geçmişi",
    },
    qrModal: {
      closeLabel: "Kapat",
      subtitle: "Telefon kameranızla okutarak doğrudan mağazaya geçin.",
      openBrowser: "Tarayıcıda Aç",
    },
    waitlist: {
      labelSuffix: "TestFlight / Açık Beta Davetiyesi",
      placeholder: "eposta@adresiniz.com",
      submit: "Katıl",
      submitting: "Kaydediliyor...",
      errorGeneric: "Bir sorun oluştu.",
      errorNetwork: "Bağlantı kurulamadı, lütfen tekrar deneyin.",
      successFallback: "Beta listesine kaydınız alındı.",
    },
    notes: {
      eyebrow: "Günlük",
      title: "Mühendislik Notları",
      subtitle:
        "Uygulamalarımızı geliştirirken aldığımız mimari kararlar, performans iyileştirmeleri ve tasarım detayları.",
      backToNotes: "Tüm Notlara Dön",
      relatedApp: "İlgili Uygulama",
      inspectApp: "Ürünü İncele",
    },
    pressKit: {
      eyebrow: "Medya & Kaynaklar",
      title: "Basın Kiti",
      subtitle:
        "ve geliştirdiğimiz mobil uygulamalar hakkında yayınlarda kullanabileceğiniz özet bilgiler, marka renkleri ve ürün kimlikleri.",
      bioTitle: "Stüdyo Tanıtım Metni",
      founded: "Kuruluş",
      location: "Konum",
      contact: "Basın İletişim",
      colorsTitle: "Renk Paleti",
      appsTitle: "Uygulama Kimlikleri",
      accentLabel: "Vurgu",
      colors: [
        { name: "Saf Siyah (Zemin)", hex: "#000000" },
        { name: "Yükseltilmiş Yüzey", hex: "#0B0B0D" },
        { name: "Gümüş Beyaz", hex: "#F5F5F7" },
        { name: "İkincil Gri", hex: "#86868B" },
      ],
    },
    footer: {
      apps: "Uygulamalar",
      resources: "Kaynaklar",
      about: "Hakkımızda",
      notes: "Mühendislik Notları",
      pressKit: "Basın Kiti",
      rights: "Tüm hakları saklıdır.",
    },
  },
  en: {
    nav: {
      apps: "Apps",
      showcase: "Showcase",
      about: "About",
      philosophy: "Philosophy",
      notes: "Notes",
      team: "Team",
      contact: "Get in Touch",
    },
    hero: {
      badge: "Independent Mobile Software Collective",
      titleLine1: "Free of clutter.",
      titleMuted: "Software people",
      titleEnd: "actually use.",
      ctaPrimary: "Explore Apps",
      ctaSecondary: "Read Our Story",
    },
    showcase: {
      eyebrow: "Featured Products",
      title: "Interfaces with purpose in every pixel.",
      inspect: "Explore Details",
    },
    catalog: {
      eyebrow: "Catalog",
      title: "All Applications",
      subtitle:
        "Browse every mobile product we build, inspect technical specifications, and follow release history.",
      empty: "No applications in this category yet.",
      filters: {
        all: "All",
        live: "Live",
        beta: "Beta",
        "in-development": "In Development",
      },
    },
    about: {
      readMore: "Read Our Full Story",
      backHome: "Back to Home",
      meetTeam: "Meet the Team",
    },
    philosophy: {
      eyebrow: "Engineering Approach",
      titleLine1: "Less, but better.",
      titleMuted: "Software built to last.",
      subtitle:
        "We adopt modern mobile technologies not for trends, but to deliver a quieter, faster, and more dependable experience.",
      items: [
        {
          number: "01",
          title: "Native Speed & Fluidity",
          description:
            "Engineering that respects 60/120 Hz displays, eliminates jank, and uses device hardware efficiently.",
        },
        {
          number: "02",
          title: "Privacy by Default",
          description:
            "We never sell user data to ad networks. Whenever possible, we rely on local encryption and on-device processing.",
        },
        {
          number: "03",
          title: "Continuity & Care",
          description:
            "Shipping an app is only the start. We build living products ready for new OS releases from day one.",
        },
        {
          number: "04",
          title: "Simplicity Is Subtraction",
          description:
            "Before adding any feature, we ask: 'Would removing this make the product clearer?' Only essentials stay.",
        },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "A friend group building together.",
      subtitle:
        "Without agency hierarchy, we take direct ownership of every line of code and every pixel from concept to launch.",
      ctaTitle: "Have an idea or feedback to share?",
      ctaSubtitle:
        "Reach out directly to share feedback on our apps, join beta testing, or explore a collaboration.",
      ctaButton: "Send Email",
    },
    appDetail: {
      backToApps: "Back to All Apps",
      appStoreBtn: "View on App Store",
      playStoreBtn: "View on Google Play",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      screenshotsTitle: "Interface Highlights",
      featuresTitle: "Key Features",
      changelogTitle: "Release History",
    },
    qrModal: {
      closeLabel: "Close",
      subtitle: "Scan with your phone camera to open the store page directly.",
      openBrowser: "Open in Browser",
    },
    waitlist: {
      labelSuffix: "TestFlight / Open Beta Invite",
      placeholder: "you@example.com",
      submit: "Join",
      submitting: "Saving...",
      errorGeneric: "Something went wrong.",
      errorNetwork: "Connection failed, please try again.",
      successFallback: "You have been added to the beta waitlist.",
    },
    notes: {
      eyebrow: "Journal",
      title: "Engineering Notes",
      subtitle:
        "Architectural decisions, performance improvements, and design details from building our mobile apps.",
      backToNotes: "Back to All Notes",
      relatedApp: "Related App",
      inspectApp: "View Product",
    },
    pressKit: {
      eyebrow: "Media & Resources",
      title: "Press Kit",
      subtitle:
        "summary details, brand colors, and product identities you can use when featuring our mobile applications.",
      bioTitle: "Studio Overview",
      founded: "Founded",
      location: "Location",
      contact: "Press Contact",
      colorsTitle: "Color Palette",
      appsTitle: "App Identities",
      accentLabel: "Accent",
      colors: [
        { name: "Pure Black (Canvas)", hex: "#000000" },
        { name: "Elevated Surface", hex: "#0B0B0D" },
        { name: "Silver White", hex: "#F5F5F7" },
        { name: "Secondary Gray", hex: "#86868B" },
      ],
    },
    footer: {
      apps: "Applications",
      resources: "Resources",
      about: "About Us",
      notes: "Engineering Notes",
      pressKit: "Press Kit",
      rights: "All rights reserved.",
    },
  },
} as const;
