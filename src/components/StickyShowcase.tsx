"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  APPS,
  STATUS_LABELS_BY_LOCALE,
  getLocalizedApp,
  type MobileApp,
} from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneMockup } from "./PhoneMockup";

function ShowcaseStep({
  app,
  isActive,
  onActivate,
  inspectLabel,
  statusLabel,
}: {
  app: MobileApp;
  isActive: boolean;
  onActivate: () => void;
  inspectLabel: string;
  statusLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-42% 0px -42% 0px" });

  useEffect(() => {
    if (inView) {
      onActivate();
    }
  }, [inView, onActivate]);

  return (
    <div
      ref={ref}
      className={`flex min-h-[65vh] flex-col justify-center py-12 transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-35 hover:opacity-70"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: app.accentColor }}
        />
        <span className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
          {app.category} · {statusLabel}
        </span>
      </div>

      <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {app.name}
      </h3>

      <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#d1d1d6]">
        {app.tagline}
      </p>

      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#86868b]">
        {app.fullDescription[0]}
      </p>

      <div className="mt-8 grid max-w-lg grid-cols-2 gap-4">
        {app.features.slice(0, 2).map((feat) => (
          <div
            key={feat.title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
          >
            {feat.metric && (
              <p className="font-mono text-xs text-white/70">{feat.metric}</p>
            )}
            <p className="mt-1 text-sm font-medium text-white">{feat.title}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-6">
        <Link
          href={`/apps/${app.slug}`}
          className="group inline-flex items-center gap-2 text-sm font-medium text-white"
        >
          <span>{inspectLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        <div className="flex items-center gap-2 text-xs text-[#6e6e73]">
          {app.platforms.map((p) => (
            <span
              key={p}
              className="rounded-full border border-white/10 px-2.5 py-0.5 text-[#a1a1a6]"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StickyShowcase() {
  const { locale, t } = useLanguage();
  const featuredApps = APPS.filter((app) => app.featured).map((app) =>
    getLocalizedApp(app, locale)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = featuredApps[activeIndex] ?? featuredApps[0];

  if (!activeApp) return null;

  return (
    <section
      id="vitrin"
      className="relative border-t border-white/[0.06] bg-[#050507] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
            {t.showcase.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.showcase.title}
          </h2>
        </motion.div>

        {/* Mobil & Tablet İnteraktif Sekmeli Vitrin (< lg) */}
        <div className="mt-8 lg:hidden">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2">
            {featuredApps.map((app, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={app.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/10 bg-white/[0.03] text-[#a1a1a6]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: app.accentColor }}
                  />
                  {app.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-center">
            <PhoneMockup app={activeApp} compact />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-8 w-full rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#86868b]">
                    {activeApp.category}
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-[#d1d1d6]">
                    {STATUS_LABELS_BY_LOCALE[locale][activeApp.status]}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {activeApp.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#d1d1d6]">
                  {activeApp.tagline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#86868b]">
                  {activeApp.fullDescription[0]}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {activeApp.features.slice(0, 2).map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                    >
                      {feat.metric && (
                        <p className="font-mono text-[11px] text-white/70">
                          {feat.metric}
                        </p>
                      )}
                      <p className="mt-1 text-xs font-medium text-white">
                        {feat.title}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/apps/${activeApp.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-medium text-black"
                >
                  <span>{t.showcase.inspect}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Masaüstü Sticky Scroll Vitrin (lg+) */}
        <div className="mt-12 hidden grid-cols-12 gap-12 lg:grid">
          <div className="col-span-6">
            {featuredApps.map((app, index) => (
              <ShowcaseStep
                key={app.slug}
                app={app}
                isActive={index === activeIndex}
                onActivate={() => setActiveIndex(index)}
                inspectLabel={t.showcase.inspect}
                statusLabel={STATUS_LABELS_BY_LOCALE[locale][app.status]}
              />
            ))}
          </div>

          <div className="col-span-6">
            <div className="sticky top-28 flex flex-col items-center justify-center py-8">
              <PhoneMockup app={activeApp} />

              <div className="mt-8 flex items-center gap-2">
                {featuredApps.map((app, index) => (
                  <button
                    key={app.slug}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={app.name}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-8 bg-white"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
