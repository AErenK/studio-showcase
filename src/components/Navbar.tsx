"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.apps, href: "/#uygulamalar" },
    { label: t.nav.showcase, href: "/#vitrin" },
    { label: t.nav.about, href: "/hakkimizda" },
    { label: t.nav.notes, href: "/notlar" },
    { label: t.nav.team, href: "/#ekip" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-white/[0.08] bg-black/85 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="text-[15px] font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          {siteConfig.name}
        </Link>

        {/* Masaüstü Menü */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] text-[#a1a1a6] transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLocale("tr")}
              className={`rounded-full px-2 py-0.5 font-medium transition-colors ${
                locale === "tr" ? "bg-white text-black" : "text-[#86868b]"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2 py-0.5 font-medium transition-colors ${
                locale === "en" ? "bg-white text-black" : "text-[#86868b]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/#iletisim"
            className="rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            {t.nav.contact}
          </Link>
        </div>

        {/* Mobil Sağ Kontroller (Dil + Menü) */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLocale("tr")}
              className={`rounded-full px-2 py-0.5 font-medium transition-colors ${
                locale === "tr" ? "bg-white text-black" : "text-[#86868b]"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2 py-0.5 font-medium transition-colors ${
                locale === "en" ? "bg-white text-black" : "text-[#86868b]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menüyü aç veya kapat"
            className="rounded-full p-2 text-[#a1a1a6] hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Animasyonlu Mobil Açılır Menü */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/[0.08] bg-black/95 px-5 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-[#d1d1d6] transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#iletisim"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-xs font-medium text-black"
              >
                {t.nav.contact}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
