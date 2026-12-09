"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { X, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DownloadQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  appName: string;
  storeName: "App Store" | "Google Play";
  url: string;
  accentColor: string;
}

export function DownloadQRModal({
  isOpen,
  onClose,
  appName,
  storeName,
  url,
  accentColor,
}: DownloadQRModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl border border-white/15 bg-[#111114] p-7 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.qrModal.closeLabel}
              className="absolute right-4 top-4 rounded-full p-2 text-[#86868b] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className="mx-auto inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h3 className="mt-3 text-lg font-semibold text-white">
              {appName} · {storeName}
            </h3>
            <p className="mt-1.5 text-xs text-[#86868b]">
              {t.qrModal.subtitle}
            </p>

            <div className="mx-auto mt-6 w-fit rounded-2xl bg-white p-4">
              <QRCodeSVG value={url} size={168} level="M" />
            </div>

            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black transition-transform hover:scale-[1.01]"
            >
              {t.qrModal.openBrowser}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
