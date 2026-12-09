"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  APPS,
  STATUS_LABELS_BY_LOCALE,
  getLocalizedApp,
  type AppStatus,
} from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";

type FilterOption = "all" | AppStatus;

export function AppCatalog() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<FilterOption>("all");

  const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
    { value: "all", label: t.catalog.filters.all },
    { value: "live", label: t.catalog.filters.live },
    { value: "beta", label: t.catalog.filters.beta },
    { value: "in-development", label: t.catalog.filters["in-development"] },
  ];

  const localizedApps = APPS.map((app) => getLocalizedApp(app, locale));
  const filteredApps =
    filter === "all"
      ? localizedApps
      : localizedApps.filter((app) => app.status === filter);

  return (
    <section
      id="uygulamalar"
      className="border-t border-white/[0.06] bg-black py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
              {t.catalog.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {t.catalog.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#86868b] sm:text-base">
              {t.catalog.subtitle}
            </p>
          </div>

          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1">
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-white text-black"
                      : "text-[#a1a1a6] hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app, idx) => (
            <motion.div
              key={app.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Link
                href={`/apps/${app.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 transition-all duration-300 hover:border-white/20 hover:bg-[#111114] sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                  style={{ backgroundColor: app.accentColor }}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#86868b]">
                      {app.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#d1d1d6]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: app.accentColor }}
                      />
                      {STATUS_LABELS_BY_LOCALE[locale][app.status]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:mt-5">
                    {app.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1a6]">
                    {app.shortDescription}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/[0.06] pt-4 sm:mt-8 sm:pt-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {app.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-[#a1a1a6]"
                        >
                          {platform}
                        </span>
                      ))}
                      <span className="font-mono text-[11px] text-[#6e6e73]">
                        v{app.version}
                      </span>
                    </div>

                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all duration-200 group-hover:border-white/30 group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredApps.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-10 text-center sm:mt-12 sm:p-12">
            <p className="text-sm text-[#86868b]">{t.catalog.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}
