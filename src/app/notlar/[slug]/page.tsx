import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NOTES, getNoteBySlug } from "@/data/notes";
import { NoteDetailView } from "@/components/NoteDetailView";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: "Not Bulunamadı" };
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  return <NoteDetailView note={note} />;
}
