"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getLocalizedNote, type EngineeringNote } from "@/data/notes";
import { getAppBySlug, getLocalizedApp } from "@/data/apps";
import { useLanguage } from "@/context/LanguageContext";

export function NoteDetailView({ note: rawNote }: { note: EngineeringNote }) {
  const { locale, t } = useLanguage();
  const note = getLocalizedNote(rawNote, locale);
  const rawApp = note.appSlug ? getAppBySlug(note.appSlug) : undefined;
  const relatedApp = rawApp ? getLocalizedApp(rawApp, locale) : undefined;

  return (
    <article className="min-h-screen bg-black pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/notlar"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#86868b] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.notes.backToNotes}
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-[#86868b]">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[#d1d1d6]">
            {note.category}
          </span>
          <span>{note.date}</span>
          <span>·</span>
          <span>{note.readTime}</span>
        </div>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
          {note.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#a1a1a6]">
          {note.summary}
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#d1d1d6]">
          {note.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {note.codeSnippet && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b0d]">
            <div className="border-b border-white/[0.06] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#6e6e73]">
              {note.codeSnippet.language}
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#f5f5f7]">
              <code>{note.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {relatedApp && (
          <div className="mt-14 flex items-center justify-between rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-6">
            <div>
              <p className="text-xs text-[#86868b]">{t.notes.relatedApp}</p>
              <p className="mt-1 text-lg font-medium text-white">
                {relatedApp.name}
              </p>
            </div>
            <Link
              href={`/apps/${relatedApp.slug}`}
              className="rounded-full bg-white px-5 py-2 text-xs font-medium text-black transition-transform hover:scale-[1.02]"
            >
              {t.notes.inspectApp}
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
