"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import type { Category } from "@/lib/projects";

const CATEGORIES: Array<"all" | Category> = ["all", "nature", "street", "sports"];

/**
 * Filter chips for the projects index. Client component so the URL's
 * `?category=` parameter updates without a full navigation. Chips replace
 * the grid in place — Next re-runs the server component on param change.
 */
export function FilterBar({ active }: { active: "all" | Category }) {
  const router = useRouter();
  const params = useSearchParams();

  const onChange = useCallback(
    (next: "all" | Category) => {
      const sp = new URLSearchParams(params.toString());
      if (next === "all") sp.delete("category");
      else sp.set("category", next);
      const qs = sp.toString();
      router.replace(qs ? `/projects?${qs}` : "/projects", { scroll: false });
    },
    [params, router]
  );

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {CATEGORIES.map((c) => {
        const isActive = c === active;
        return (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c)}
            aria-pressed={isActive}
            className={
              "px-4 py-2 text-sm rounded-full border transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] " +
              (isActive
                ? "bg-charcoal text-bone border-charcoal"
                : "bg-transparent text-charcoal/80 border-charcoal/15 hover:border-charcoal/40")
            }
          >
            {c === "all" ? "All" : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
