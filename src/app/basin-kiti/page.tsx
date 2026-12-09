"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/config/site";
import { APPS, getLocalizedApp } from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";

export default function PressKitPage() {
  const { locale, t } = useLanguage();
  const localizedSite = siteConfig.localized[locale];
  const localizedApps = APPS.map((app) => getLocalizedApp(app, locale));
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  function copyHex(hex: string) {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  }

  return (
    <section className="min-h-screen bg-black pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
          {t.pressKit.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {t.pressKit.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
          {siteConfig.shortName} {t.pressKit.subtitle}
        </p>

        {/* Marka Özeti */}
        <div className="mt-14 rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-8">
          <h2 className="text-lg font-medium text-white">
            {t.pressKit.bioTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1a6]">
            {siteConfig.name} — {localizedSite.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-6 border-t border-white/[0.06] pt-6 text-xs text-[#86868b]">
            <div>
              <span className="block text-[#6e6e73]">{t.pressKit.founded}</span>
              <span className="mt-1 block text-white">
                {siteConfig.foundedYear}
              </span>
            </div>
            <div>
              <span className="block text-[#6e6e73]">
                {t.pressKit.location}
              </span>
              <span className="mt-1 block text-white">
                {localizedSite.location}
              </span>
            </div>
            <div>
              <span className="block text-[#6e6e73]">{t.pressKit.contact}</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 block text-white underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        {/* Renk Paleti */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-white">
            {t.pressKit.colorsTitle}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {t.pressKit.colors.map((color) => (
              <button
                key={color.hex}
                type="button"
                onClick={() => copyHex(color.hex)}
                className="group rounded-2xl border border-white/[0.08] bg-[#0b0b0d] p-4 text-left transition-colors hover:border-white/25"
              >
                <div
                  className="h-16 w-full rounded-xl border border-white/10"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-white">
                      {color.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#86868b]">
                      {color.hex}
                    </p>
                  </div>
                  {copiedHex === color.hex ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#6e6e73] group-hover:text-white" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Uygulama Kimlikleri */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-white">
            {t.pressKit.appsTitle}
          </h2>
          <div className="mt-6 space-y-4">
            {localizedApps.map((app) => (
              <div
                key={app.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0b0d] p-6 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-base font-semibold text-black"
                    style={{ backgroundColor: app.accentColor }}
                  >
                    {app.name.slice(0, 1)}
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">
                      {app.name} · v{app.version}
                    </h3>
                    <p className="text-xs text-[#86868b]">{app.tagline}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#a1a1a6]">
                  {t.pressKit.accentLabel}: {app.accentColor}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
