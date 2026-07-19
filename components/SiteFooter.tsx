import Link from "next/link";

/**
 * Mersi-style footer. Cream paper, minimal link list, large monogram
 * mark as the silent focal point. Square corners, no border lines.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-32">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 py-20 flex flex-col items-center justify-between gap-10">
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="monogram-hover text-charcoal"
          style={{
            width: "clamp(60px, 8vw, 110px)",
            height: "clamp(60px, 8vw, 110px)",
          }}
        >
          {/* Placeholder monogram — replace path with the user's initials. */}
          <path
            d="M20 80 V 25 L 50 55 L 80 25 V 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
        <nav className="flex items-center gap-8 text-xs uppercase tracking-[0.18em]">
          <Link href="/projects" className="link-underline text-charcoal/70">
            work
          </Link>
          <Link href="/about" className="link-underline text-charcoal/70">
            about
          </Link>
          <Link href="/contact" className="link-underline text-charcoal/70">
            contact
          </Link>
        </nav>
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted text-center">
          © {year} · photography
        </p>
      </div>
    </footer>
  );
}
