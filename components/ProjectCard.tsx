import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

/**
 * Mersi-style image-first tile. Square corners, no border, no
 * always-visible title. Title + meta appear only on hover via a
 * subtle gradient scrim + text fade-in.
 *
 * Mixed-aspect masonry: tiles toggle between portrait and landscape
 * based on index to create Mersi's irregular grid rhythm. The parent
 * grid uses `grid-auto-flow: dense` to fill gaps without manual spans.
 */
function aspectForIndex(i: number): "landscape" | "portrait" | "tall" {
  // 0 = landscape, 1 = portrait, 2 = landscape, 3 = tall, repeat.
  const cycle = [0, 1, 0, 2, 0, 1, 2, 0, 1, 0];
  const v = cycle[i % cycle.length];
  if (v === 0) return "landscape";
  if (v === 1) return "portrait";
  return "tall";
}

function aspectClass(a: ReturnType<typeof aspectForIndex>): string {
  switch (a) {
    case "landscape":
      return "aspect-[3/2]";
    case "portrait":
      return "aspect-[3/4]";
    case "tall":
      return "aspect-[1/2]";
  }
}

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
  const aspect = aspectForIndex(index);
  const dateLabel = new Date(project.date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
  });
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="reveal-on-scroll group block relative overflow-hidden bg-charcoal/5"
      data-i={String(index % 12)}
      style={{ "--i": index % 12 } as React.CSSProperties}
    >
      <div className={aspectClass(aspect)}>
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-[var(--dur-deliberate)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--dur-base)] ease-[var(--ease-out-soft)]" />
      <div className="absolute bottom-0 left-0 right-0 p-5 text-bone opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-[var(--dur-base)] ease-[var(--ease-out-soft)]">
        <p className="font-serif text-2xl leading-tight text-balance">
          {project.title}
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-bone/70 mt-2">
          {project.category} · {dateLabel}
        </p>
      </div>
    </Link>
  );
}
