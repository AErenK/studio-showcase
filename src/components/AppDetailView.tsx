"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, QrCode, Sun, Moon } from "lucide-react";
import {
  STATUS_LABELS_BY_LOCALE,
  getLocalizedApp,
  type MobileApp,
} from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneMockup } from "./PhoneMockup";
import { DownloadQRModal } from "./DownloadQRModal";
import { WaitlistForm } from "./WaitlistForm";

export function AppDetailView({ app: rawApp }: { app: MobileApp }) {
  const { locale, t } = useLanguage();
  const app = getLocalizedApp(rawApp, locale);

  const [previewTheme, setPreviewTheme] = useState<"dark" | "light">("dark");
  const [qrModal, setQrModal] = useState<{
    storeName: "App Store" | "Google Play";
    url: string;
  } | null>(null);

  return (
    <article className="min-h-screen bg-black pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Link
          href="/#uygulamalar"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#86868b] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.appDetail.backToApps}
        </Link>

        <div className="mt-8 grid grid-cols-1 items-center gap-12 sm:mt-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#d1d1d6]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: app.accentColor }}
                />
                {STATUS_LABELS_BY_LOCALE[locale][app.status]}
              </span>
              <span className="text-xs text-[#86868b]">
                {app.category} · v{app.version}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:mt-6 sm:text-6xl">
              {app.name}
            </h1>

            <p className="mt-3 text-lg leading-relaxed text-[#d1d1d6] sm:mt-4 sm:text-xl">
              {app.tagline}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#a1a1a6] sm:mt-6 sm:text-base">
              {app.fullDescription.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {(app.appStoreUrl || app.playStoreUrl) && (
              <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                {app.appStoreUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setQrModal({
                        storeName: "App Store",
                        url: app.appStoreUrl!,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
                  >
                    <QrCode className="h-4 w-4" />
                    {t.appDetail.appStoreBtn}
                  </button>
                )}
                {app.playStoreUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setQrModal({
                        storeName: "Google Play",
                        url: app.playStoreUrl!,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
                  >
                    <QrCode className="h-4 w-4" />
                    {t.appDetail.playStoreBtn}
                  </button>
                )}
              </div>
            )}

            {(app.status === "beta" || app.status === "in-development") && (
              <WaitlistForm appName={app.name} appSlug={app.slug} />
            )}

            <div className="mt-7 flex flex-wrap items-center gap-2 sm:mt-8">
              {app.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-xs text-[#a1a1a6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <PhoneMockup app={app} theme={previewTheme} />

            <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 text-xs">
              <button
                type="button"
                onClick={() => setPreviewTheme("dark")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                  previewTheme === "dark"
                    ? "bg-white font-medium text-black"
                    : "text-[#86868b] hover:text-white"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                {t.appDetail.darkMode}
              </button>
              <button
                type="button"
                onClick={() => setPreviewTheme("light")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                  previewTheme === "light"
                    ? "bg-white font-medium text-black"
                    : "text-[#86868b] hover:text-white"
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                {t.appDetail.lightMode}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Teknik Özellikler Şeridi */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:mt-24 sm:grid-cols-4 sm:p-8">
          {app.specs.map((spec) => (
            <div key={spec.label}>
              <p className="text-xs text-[#6e6e73]">{spec.label}</p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

        {/* Ekran Önizlemeleri Galerisi (Mobilde Yatay Kaydırmalı) */}
        {app.screenshots && app.screenshots.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.appDetail.screenshotsTitle}
            </h2>
            <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
              {app.screenshots.map((shot, idx) => (
                <motion.div
                  key={shot.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="w-[82%] shrink-0 snap-start rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:w-[60%] sm:p-6 md:w-auto"
                >
                  <div className="flex h-36 flex-col justify-between rounded-2xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-transparent p-5">
                    <span className="font-mono text-[11px] text-[#86868b]">
                      0{idx + 1} · {app.name}
                    </span>
                    <p
                      className="text-2xl font-semibold tracking-tight"
                      style={{ color: app.accentColor }}
                    >
                      {shot.focusMetric}
                    </p>
                  </div>
                  <h3 className="mt-5 text-base font-medium text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#86868b]">
                    {shot.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Detaylı Özellikler */}
        <div className="mt-16 sm:mt-24">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {t.appDetail.featuresTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
            {app.features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:p-7"
              >
                {feature.metric && (
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-black"
                    style={{ backgroundColor: app.accentColor }}
                  >
                    {feature.metric}
                  </span>
                )}
                <h3 className="mt-4 text-lg font-medium text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#86868b]">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sürüm Geçmişi */}
        {app.changelog.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.appDetail.changelogTitle}
            </h2>
            <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
              {app.changelog.map((release) => (
                <div
                  key={release.version}
                  className="rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-medium text-white">
                      v{release.version}
                    </span>
                    <span className="text-xs text-[#6e6e73]">
                      {release.date}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[#a1a1a6]">
                    {release.notes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <DownloadQRModal
        isOpen={qrModal !== null}
        onClose={() => setQrModal(null)}
        appName={app.name}
        storeName={qrModal?.storeName ?? "App Store"}
        url={qrModal?.url ?? ""}
        accentColor={app.accentColor}
      />
    </article>
  );
}
