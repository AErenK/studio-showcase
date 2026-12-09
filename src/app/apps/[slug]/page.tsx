import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPS, getAppBySlug } from "@/data/apps";
import { AppDetailView } from "@/components/AppDetailView";

interface AppPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: AppPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    return { title: "Uygulama Bulunamadı" };
  }
  return {
    title: app.name,
    description: app.shortDescription,
  };
}

export default async function AppDetailPage({ params }: AppPageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  return <AppDetailView app={app} />;
}
