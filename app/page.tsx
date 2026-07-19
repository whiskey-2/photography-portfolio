import Image from "next/image";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

const HERO_HEADLINE = "nature, street, and the occasional match";

/**
 * Home as continuous image-forward scroll, Mersi-style: full-bleed
 * hero at the top, then a single-column-of-tiles masonry grid below —
 * no "featured strip" + "category strip" section framework. The grid
 * IS the home page. Nav and motion carry the rest.
 */
export default async function HomePage() {
  const projects = await getAllProjects();
  const hero = projects.find((p) => p.featured) ?? projects[0];
  const tiles = projects; // all of them, recent first

  if (!hero) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-serif text-5xl sm:text-7xl lowercase text-charcoal">
            {HERO_HEADLINE}
          </h1>
          <p className="mt-6 text-muted text-sm">
            nothing published yet — add the first one via{" "}
            <Link href="/admin" className="link-underline">
              /admin
            </Link>
            .
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero: full-bleed. No gradient scrim over the top half — Mersi
          preserves photo color top-side; a soft scrim only at the bottom
          for headline legibility. */}
      <section className="relative w-full h-[92vh] min-h-[560px] overflow-hidden">
        <Image
          src={hero.cover}
          alt={hero.title}
          fill
          sizes="100vw"
          priority
          fetchPriority="high"
          className="object-cover hero-in ken-burns"
          style={{
            animation:
              "hero-in var(--dur-base) var(--ease-out-soft) both, ken-burns 12s var(--ease-out-soft) infinite both",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 pb-12 sm:pb-16">
            <p
              className="text-[10px] uppercase tracking-[0.25em] text-bone/85 mb-3"
              style={{
                animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
                animationDelay: "100ms",
              }}
            >
              featured · {hero.category}
            </p>
            <h1
              className="font-serif text-5xl sm:text-8xl leading-[1.05] max-w-4xl text-bone lowercase text-balance"
              style={{
                animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
                animationDelay: "200ms",
              }}
            >
              {HERO_HEADLINE}
            </h1>
          </div>
        </div>
      </section>

      {/* Continuous grid: all projects, mixed-aspect tiles. Mersi's
          rhythm is image-after-image, not labeled sections. */}
      <section className="mx-auto max-w-[1600px] px-6 sm:px-10 pt-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 [grid-auto-flow:dense] [align-items:start]">
          {tiles.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              priority={i < 2}
            />
          ))}
        </div>
      </section>

      {/* Quiet end-of-page CTA, no button. */}
      <section className="mx-auto max-w-[1600px] px-6 sm:px-10 py-32 text-center reveal-on-scroll">
        <p className="font-serif text-3xl sm:text-5xl text-charcoal lowercase">
          want a shoot like one of these?
        </p>
        <Link
          href="/contact"
          className="link-underline inline-block mt-6 text-xs uppercase tracking-[0.2em] text-charcoal/70"
        >
          get in touch →
        </Link>
      </section>
    </>
  );
}
