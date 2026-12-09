"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { APPS, getLocalizedApp } from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneMockup } from "./PhoneMockup";

export function HeroSection() {
  const { locale, t } = useLanguage();
  const localizedSite = siteConfig.localized[locale];
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Karşıt yönlü paralaks yalnızca masaüstünde (yan yana düzende) uygulanır; mobilde çakışmayı önler
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -70 : 0]);
  const phoneScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isDesktop ? 0.94 : 1]
  );
  const textY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 45 : 0]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.7],
    [1, isDesktop ? 0.15 : 1]
  );

  const leadApp = APPS[0] ? getLocalizedApp(APPS[0], locale) : undefined;

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-black pt-24 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[100svh] lg:pt-36"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -z-0 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px] sm:h-[520px] sm:w-[900px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs text-[#a1a1a6]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[34px] leading-[1.08] font-semibold tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-[64px] lg:leading-[1.05]"
          >
            {t.hero.titleLine1}
            <br />
            <span className="text-[#86868b]">{t.hero.titleMuted}</span>{" "}
            {t.hero.titleEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#a1a1a6] sm:mt-6 sm:text-lg lg:mx-0"
          >
            {localizedSite.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:items-center lg:justify-start"
          >
            <Link
              href="#uygulamalar"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t.hero.ctaPrimary}
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            <Link
              href="/hakkimizda"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
            >
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: phoneY, scale: phoneScale }}
          className="lg:col-span-5"
        >
          {leadApp && <PhoneMockup app={leadApp} />}
        </motion.div>
      </div>
    </section>
  );
}
