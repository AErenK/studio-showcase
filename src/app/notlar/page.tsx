"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NOTES, getLocalizedNote } from "@/data/notes";
import { useLanguage } from "@/context/LanguageContext";

export default function NotesPage() {
  const { locale, t } = useLanguage();
  const localizedNotes = NOTES.map((note) => getLocalizedNote(note, locale));

  return (
    <section className="min-h-screen bg-black pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-[#86868b]">
          {t.notes.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {t.notes.title}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
          {t.notes.subtitle}
        </p>

        <div className="mt-14 space-y-6">
          {localizedNotes.map((note) => (
            <Link
              key={note.slug}
              href={`/notlar/${note.slug}`}
              className="group block rounded-3xl border border-white/[0.08] bg-[#0b0b0d] p-7 transition-all duration-300 hover:border-white/20 hover:bg-[#111114]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#86868b]">
                <span>{note.category}</span>
                <span>
                  {note.date} · {note.readTime}
                </span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {note.title}
                </h2>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#a1a1a6]">
                {note.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
