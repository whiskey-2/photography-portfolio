import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

/**
 * Project tile: cover image (next/image, intrinsic dims for zero CLS),
 * title/category/date overlay, fade-up reveal on scroll via `.reveal-on-scroll`.
 * Used on the home featured strip and the `/projects` index.
 */
export function ProjectCard({
  project,
  index = 0,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  project: Project;
  index?: number;
  sizes?: string;
  priority?: boolean;
}) {
  const dateLabel = new Date(project.date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
  });
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="reveal-on-scroll group block relative overflow-hidden rounded-sm bg-charcoal/5"
      data-i={String(index % 12)}
      style={{ "--i": index % 12 } as React.CSSProperties}
    >
      <Image
        src={project.cover}
        alt={project.title}
        width={project.coverDimensions.width}
        height={project.coverDimensions.height}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className="w-full h-auto object-cover aspect-[3/2] transition-transform duration-[var(--dur-deliberate)] ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-90" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-bone">
        <p className="font-serif text-xl sm:text-2xl leading-tight">
          {project.title}
        </p>
        <p className="text-xs uppercase tracking-wider text-bone/80 mt-1">
          {project.category} · {dateLabel}
        </p>
      </div>
    </Link>
  );
}
