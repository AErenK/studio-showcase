"use client";

import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function TeamSection() {
  const { locale, t } = useLanguage();
  const team = siteConfig.localized[locale].team;

  return (
    <section
      id="ekip"
      className="border-t border-white/[0.06] bg-black py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
            {t.team.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.team.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
            {t.team.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-xs text-white/80">
                0{idx + 1}
              </div>
              <h3 className="mt-4 text-base font-medium text-white sm:mt-5">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#86868b]">
                {member.role}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#a1a1a6] sm:mt-3">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>

        <div
          id="iletisim"
          className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-6 sm:mt-20 sm:flex-row sm:items-center sm:gap-8 sm:p-12"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {t.team.ctaTitle}
            </h3>
            <p className="mt-2 max-w-lg text-sm text-[#86868b]">
              {t.team.ctaSubtitle}
            </p>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            {t.team.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
