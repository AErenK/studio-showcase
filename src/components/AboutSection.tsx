"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function AboutSection() {
  const { locale, t } = useLanguage();
  const about = siteConfig.localized[locale].about;

  return (
    <section
      id="hakkimizda"
      className="border-t border-white/[0.06] bg-black py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {about.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d1d1d6] sm:mt-5 sm:text-lg">
              {about.lead}
            </p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#86868b] sm:mt-5 sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <Link
              href="/hakkimizda"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-white sm:mt-8"
            >
              <span>{t.about.readMore}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div className="space-y-5 sm:space-y-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:p-6"
                >
                  <p className="text-2xl font-semibold tracking-tight text-white">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#86868b]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-6 sm:p-7">
              <h3 className="text-sm font-medium text-white">
                {about.processTitle}
              </h3>
              <div className="mt-5 space-y-5">
                {about.processSteps.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-[#6e6e73]">
                      {step.step}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#86868b]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
