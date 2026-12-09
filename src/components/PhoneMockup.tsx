"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { MobileApp } from "@/data/apps";

interface PhoneMockupProps {
  app: MobileApp;
  compact?: boolean;
  theme?: "dark" | "light";
  interactive3D?: boolean;
}

export function PhoneMockup({
  app,
  compact = false,
  theme = "dark",
  interactive3D = true,
}: PhoneMockupProps) {
  const { mockup } = app;
  const isLight = theme === "light";
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const enable3D = interactive3D && canHover;

  // Hafif 3D perspektif eğimi (yalnızca fare/desktop cihazlarda)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!enable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    if (!enable3D) return;
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enable3D
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
          : undefined
      }
      className={`relative mx-auto select-none ${
        compact ? "w-[248px] sm:w-[260px]" : "w-[260px] sm:w-[295px] lg:w-[310px]"
      }`}
    >
      {/* Dış titanyum çerçeve */}
      <div className="relative rounded-[44px] border border-white/15 bg-gradient-to-b from-[#2a2a2e] via-[#17171a] to-[#111113] p-[9px] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)] sm:rounded-[48px] sm:p-[10px]">
        {/* Yan donanım tuşları */}
        <div className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l-sm bg-white/15" />
        <div className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l-sm bg-white/15" />
        <div className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l-sm bg-white/15" />
        <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-sm bg-white/15" />

        {/* İç cam ekran */}
        <div
          className={`relative overflow-hidden rounded-[36px] border px-3.5 pb-5 pt-3 transition-colors duration-300 sm:rounded-[39px] sm:px-4 sm:pb-6 ${
            isLight
              ? "border-black/10 bg-[#f5f5f7] text-[#1d1d1f]"
              : "border-white/[0.06] bg-[#08080a] text-white"
          }`}
        >
          {/* Üst durum çubuğu & Dynamic Island */}
          <div className="mb-4 flex items-center justify-between px-2 sm:mb-5">
            <span
              className={`text-[11px] font-medium ${
                isLight ? "text-black/80" : "text-white/80"
              }`}
            >
              09:41
            </span>
            <div className="h-[20px] w-[78px] rounded-full bg-black ring-1 ring-white/10 sm:h-[22px] sm:w-[86px]" />
            <div className="flex items-center gap-1">
              <div
                className={`h-2 w-3 rounded-[2px] border p-[1px] ${
                  isLight ? "border-black/50" : "border-white/50"
                }`}
              >
                <div
                  className={`h-full w-4/5 rounded-[1px] ${
                    isLight ? "bg-black" : "bg-white"
                  }`}
                />
              </div>
            </div>
          </div>

          {app.videoUrl ? (
            <div className="overflow-hidden rounded-2xl">
              <video
                src={app.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="h-[360px] w-full object-cover sm:h-[420px]"
              />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${app.slug}-${theme}`}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3.5 sm:space-y-4"
              >
                {/* Uygulama başlığı */}
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`text-[10px] font-medium uppercase tracking-wider ${
                        isLight ? "text-[#6e6e73]" : "text-[#86868b]"
                      }`}
                    >
                      {mockup.headerLabel}
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        isLight ? "text-[#1d1d1f]" : "text-white/90"
                      }`}
                    >
                      {app.name}
                    </p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: mockup.accentHex,
                      boxShadow: `0 0 12px ${mockup.accentHex}`,
                    }}
                  />
                </div>

                {/* Ana metrik kartı */}
                <div
                  className={`rounded-2xl border p-3.5 sm:p-4 ${
                    isLight
                      ? "border-black/[0.06] bg-white shadow-sm"
                      : "border-white/[0.08] bg-white/[0.03]"
                  }`}
                >
                  <p
                    className={`text-2xl font-semibold tracking-tight sm:text-3xl ${
                      isLight ? "text-[#1d1d1f]" : "text-white"
                    }`}
                  >
                    {mockup.mainValue}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isLight ? "text-[#6e6e73]" : "text-[#a1a1a6]"
                    }`}
                  >
                    {mockup.subLabel}
                  </p>

                  {/* Minimalist grafik çubukları */}
                  <div className="mt-3.5 flex h-10 items-end gap-1.5 sm:mt-4 sm:h-12">
                    {mockup.chartBars.map((height, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex-1 rounded-t-md"
                        style={{
                          backgroundColor:
                            idx === mockup.chartBars.length - 1
                              ? mockup.accentHex
                              : isLight
                                ? "rgba(0,0,0,0.10)"
                                : "rgba(255,255,255,0.14)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Liste satırları */}
                <div className="space-y-2">
                  {mockup.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 sm:py-2.5 ${
                        isLight
                          ? "border-black/[0.06] bg-white"
                          : "border-white/[0.05] bg-white/[0.02]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs font-medium ${
                            isLight ? "text-[#1d1d1f]" : "text-white/90"
                          }`}
                        >
                          {row.title}
                        </p>
                        <p
                          className={`truncate text-[10px] ${
                            isLight ? "text-[#6e6e73]" : "text-[#86868b]"
                          }`}
                        >
                          {row.subtitle}
                        </p>
                      </div>
                      <span
                        className={`ml-2 shrink-0 font-mono text-[11px] font-medium ${
                          isLight ? "text-[#1d1d1f]" : "text-white/85"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Alt iOS Home Indicator */}
          <div
            className={`mx-auto mt-4 h-1 w-20 rounded-full sm:mt-5 sm:w-24 ${
              isLight ? "bg-black/20" : "bg-white/25"
            }`}
          />
        </div>
      </div>

      {/* Arka plan hafif ortam ışığı */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-20 blur-3xl transition-colors duration-700 sm:-inset-8"
        style={{ backgroundColor: mockup.accentHex }}
      />
    </motion.div>
  );
}
