"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { locale, t } = useLanguage();
  const localized = siteConfig.localized[locale];
  const { about, team } = localized;

  return (
    <article className="min-h-screen bg-black pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#86868b] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.about.backHome}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mt-10 max-w-3xl"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
            {about.eyebrow} · {siteConfig.name}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
            {about.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#d1d1d6] sm:text-xl">
            {about.lead}
          </p>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </motion.div>

        {/* Öne Çıkan Değerler */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {about.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-7"
            >
              <p className="text-3xl font-semibold tracking-tight text-white">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-[#86868b]">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Çalışma Sürecimiz */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {about.processTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-7"
              >
                <span className="font-mono text-xs text-[#6e6e73]">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#86868b]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ekip Özeti */}
        <div className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.about.meetTeam}
            </h2>
            <Link
              href="/#uygulamalar"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#a1a1a6] hover:text-white"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {team.map((member, idx) => (
              <div
                key={member.name}
                className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-6"
              >
                <span className="font-mono text-xs text-[#6e6e73]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-medium text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#86868b]">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a1a6]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
