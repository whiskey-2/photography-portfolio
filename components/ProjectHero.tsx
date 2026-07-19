import Image from "next/image";
import type { Project } from "@/lib/projects";

/**
 * Full-bleed cover hero for a project case-study page.
 * `hero-in` plays once on mount (opacity 0→1). No ken-burns here — soccer
 * shoots at 80 images would compound the cost, the hero alone is enough
 * on a single-shoot page. Headline fades up 200ms after the image.
 */
export function ProjectHero({ project }: { project: Project }) {
  const dateLabel = new Date(project.date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <section className="relative w-full h-[70vh] min-h-[420px] overflow-hidden">
      <Image
        src={project.cover}
        alt={project.title}
        width={project.coverDimensions.width}
        height={project.coverDimensions.height}
        sizes="(min-width: 1024px) 66vw, 100vw"
        priority
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover hero-in"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-charcoal/20" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-10 sm:pb-14 text-bone">
          <p
            className="text-xs uppercase tracking-[0.2em] text-bone/80 mb-3"
            style={{
              animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
              animationDelay: "0ms",
            }}
          >
            {project.category}
            {project.location ? ` · ${project.location}` : ""}
          </p>
          <h1
            className="font-serif text-4xl sm:text-6xl leading-[1.1] max-w-3xl text-balance"
            style={{
              animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
              animationDelay: "200ms",
            }}
          >
            {project.title}
          </h1>
          <p
            className="mt-3 text-bone/85 text-sm"
            style={{
              animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
              animationDelay: "300ms",
            }}
          >
            {dateLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
