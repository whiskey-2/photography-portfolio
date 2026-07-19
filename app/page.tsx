import Image from "next/image";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

const CATEGORIES = [
  { key: "nature", label: "Nature" },
  { key: "street", label: "Street" },
  { key: "sports", label: "Sports" },
] as const;

const HERO_HEADLINE = "Nature, street, and the occasional match.";
const HERO_SUBHEAD =
  "Selected work from the past few years — updates monthly.";

export default async function HomePage() {
  const projects = await getAllProjects();

  // Hero source: first featured:true, else most-recent.
  const hero = projects.find((p) => p.featured) ?? projects[0];

  // Featured strip: 4 most-recent (or all featured, expanded to 4).
  const featured = (
    projects.filter((p) => p.featured).length > 0
      ? projects.filter((p) => p.featured)
      : projects
  ).slice(0, 4);

  return (
    <>
      {hero ? (
        <section className="relative w-full h-[88vh] min-h-[520px] overflow-hidden">
          <Image
            src={hero.cover}
            alt={hero.title}
            width={hero.coverDimensions.width}
            height={hero.coverDimensions.height}
            sizes="100vw"
            priority
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover hero-in ken-burns"
            style={{
              animation: `hero-in var(--dur-base) var(--ease-out-soft) both, ken-burns 12s var(--ease-out-soft) infinite both`,
              animationDelay: "0ms, 0ms",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-charcoal/20" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16 text-bone">
              <p className="text-xs uppercase tracking-[0.2em] text-bone/80 mb-3">
                Featured · {hero.category}
              </p>
              <h1 className="font-serif text-5xl sm:text-7xl leading-[1.1] max-w-3xl text-balance">
                {HERO_HEADLINE}
              </h1>
              <p className="mt-4 text-bone/90 text-base sm:text-lg max-w-xl">
                {HERO_SUBHEAD}
              </p>
              <Link
                href={`/projects/${hero.slug}`}
                className="link-underline inline-block mt-6 text-sm uppercase tracking-wider text-bone"
                style={{
                  animation: "fade-up var(--dur-base) var(--ease-out-soft) both",
                  animationDelay: "200ms",
                }}
              >
                View this shoot →
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-24">
          <h1 className="font-serif text-5xl sm:text-7xl leading-tight text-balance">
            {HERO_HEADLINE}
          </h1>
          <p className="mt-6 text-muted text-lg">
            No shoots published yet. Add the first one via{" "}
            <Link href="/admin" className="link-underline">
              /admin
            </Link>
            .
          </p>
        </section>
      )}

      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-20">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl">Selected work</h2>
            <Link
              href="/projects"
              className="link-underline text-sm text-charcoal/70"
            >
              All projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [grid-auto-flow:dense]">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-20 py-12 border-y border-charcoal/10">
        <h2 className="font-serif text-2xl sm:text-3xl mb-6">
          Browse by category
        </h2>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key}
              href={`/projects?category=${c.key}`}
              className="link-underline text-charcoal/80 hover:text-charcoal"
            >
              {c.label}
            </Link>
          ))}
          <Link
            href="/projects"
            className="link-underline text-muted hover:text-charcoal"
          >
            All →
          </Link>
        </div>
      </section>
    </>
  );
}
