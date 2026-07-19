import Link from "next/link";

/**
 * Footer: copyright + monogram + built-quietly line. Server component.
 *
 * The monogram is a hand-rendered SVG of the user's initials — the single
 * most recognizable element of the Mersi layout, preserved here without
 * copying the agency's own mark. Placeholder "M" until the user swaps it.
 * Hover handled by the `.monogram-hover` CSS utility (transform: scale(1.02)),
 * so this stays a server component with zero client JS.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-charcoal/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="monogram-hover text-charcoal"
            style={{
              width: "clamp(80px, 12vw, 160px)",
              height: "clamp(80px, 12vw, 160px)",
            }}
          >
            {/* Placeholder monogram — replace path with the user's initials. */}
            <path
              d="M20 80 V 25 L 50 55 L 80 25 V 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="text-sm text-muted">
            <p className="font-serif text-base text-charcoal">Photography</p>
            <p>© {year}. Built quietly.</p>
          </div>
        </div>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/projects" className="link-underline text-charcoal/80">
            Work
          </Link>
          <Link href="/about" className="link-underline text-charcoal/80">
            About
          </Link>
          <Link href="/contact" className="link-underline text-charcoal/80">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
