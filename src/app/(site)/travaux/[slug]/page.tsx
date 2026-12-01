import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/pages/project-detail";
import { getProject, projects } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title.fr,
    description: project.excerpt.fr,
    alternates: { canonical: `/travaux/${project.slug}` },
    openGraph: {
      title: `${project.title.fr} — PHIKRA`,
      description: project.excerpt.fr,
      images: [project.cover],
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();

  return <ProjectDetailPage slug={slug} />;
}
