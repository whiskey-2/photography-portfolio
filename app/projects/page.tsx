import { getAllProjects, type Category } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { FilterBar } from "@/components/FilterBar";
import { RevealOnScrollFallback } from "@/components/RevealOnScrollFallback";

export const metadata = {
  title: "Work",
  description:
    "Selected photography — nature, street, and occasional sports coverage.",
};

function isCategory(s: string | undefined): s is Category {
  return s === "nature" || s === "street" || s === "sports";
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const requested = searchParams?.category;
  const active: "all" | Category = isCategory(requested) ? requested : "all";
  const all = await getAllProjects();
  const filtered =
    active === "all" ? all : all.filter((p) => p.category === active);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <header className="mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl">Work</h1>
        <p className="mt-3 text-muted">
          {filtered.length} {filtered.length === 1 ? "shoot" : "shoots"}
          {active !== "all" ? ` · ${active}` : ""}
        </p>
      </header>

      <FilterBar active={active} />

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-muted">
          Nothing here yet — try another category, or add a shoot via{" "}
          <a href="/admin" className="link-underline">
            /admin
          </a>
          .
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [grid-auto-flow:dense]">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      )}

      <RevealOnScrollFallback />
    </div>
  );
}
