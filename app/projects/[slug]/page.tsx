import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getAllSlugs } from "@/lib/projects";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectIntro } from "@/components/ProjectIntro";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealOnScrollFallback } from "@/components/RevealOnScrollFallback";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Params = { params: { slug: string } };

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  try {
    const project = await getProjectBySlug(params.slug);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    return {
      title: project.title,
      description:
        project.description ||
        `Selected ${project.category} photography — ${project.title}.`,
      openGraph: {
        title: project.title,
        description:
          project.description ||
          `Selected ${project.category} photography — ${project.title}.`,
        type: "article",
        images: [
          {
            url: project.cover,
            width: project.coverDimensions.width,
            height: project.coverDimensions.height,
            alt: project.title,
          },
        ],
        url: `${siteUrl}/projects/${project.slug}`,
      },
    };
  } catch {
    return { title: "Project not found" };
  }
}

export default async function ProjectDetailPage({ params }: Params) {
  let project;
  try {
    project = await getProjectBySlug(params.slug);
  } catch {
    notFound();
  }

  return (
    <>
      <ProjectHero project={project} />
      <ProjectIntro bodyHtml={project.bodyHtml} />
      <ProjectGallery project={project} />
      <ContactCTA />
      <RevealOnScrollFallback />
    </>
  );
}
