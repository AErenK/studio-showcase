"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export function PhilosophySection() {
  const { t } = useLanguage();

  return (
    <section
      id="yaklasim"
      className="border-t border-white/[0.06] bg-[#050507] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
              {t.philosophy.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.philosophy.titleLine1}
              <br />
              <span className="text-[#86868b]">{t.philosophy.titleMuted}</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#a1a1a6] sm:mt-5 sm:text-base">
              {t.philosophy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-7">
            {t.philosophy.items.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:p-7"
              >
                <span className="font-mono text-xs text-[#6e6e73]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-medium text-white sm:mt-4">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#86868b] sm:mt-2.5">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
