"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function WaitlistForm({
  appName,
  appSlug,
}: {
  appName: string;
  appSlug: string;
}) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, appSlug, appName }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? t.waitlist.errorGeneric);
        return;
      }

      setStatus("success");
      setMessage(t.waitlist.successFallback);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(t.waitlist.errorNetwork);
    }
  }

  if (status === "success") {
    return (
      <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-md">
      <label className="block text-xs font-medium text-[#a1a1a6]">
        {appName} {t.waitlist.labelSuffix}
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] p-1.5 focus-within:border-white/40">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.waitlist.placeholder}
          className="w-full bg-transparent px-3.5 text-sm text-white placeholder-[#6e6e73] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-transform hover:scale-[1.02] disabled:opacity-50"
        >
          {status === "loading" ? t.waitlist.submitting : t.waitlist.submit}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-xs text-rose-400">{message}</p>
      )}
    </form>
  );
}
