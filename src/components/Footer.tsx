"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { APPS } from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, t } = useLanguage();
  const localized = siteConfig.localized[locale];

  return (
    <footer className="border-t border-white/[0.08] bg-black pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-white"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#86868b]">
              {localized.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#6e6e73]">
              {t.footer.apps}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {APPS.map((app) => (
                <li key={app.slug}>
                  <Link
                    href={`/apps/${app.slug}`}
                    className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                  >
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#6e6e73]">
              {t.footer.resources}
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/hakkimizda"
                  className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                >
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/notlar"
                  className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                >
                  {t.footer.notes}
                </Link>
              </li>
              <li>
                <Link
                  href="/basin-kiti"
                  className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                >
                  {t.footer.pressKit}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#6e6e73] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.foundedYear} {siteConfig.shortName}. {t.footer.rights}
          </p>
          <p>{localized.location}</p>
        </div>
      </div>
    </footer>
  );
}
