import Link from "next/link";

const NAV = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Sticky header. Transparent at top of the page (so the hero image stays
 * full-bleed with no chrome above it), fading to a blurred-bone bar as the
 * user scrolls past 24px. Pure CSS — no scroll listeners. The `backdrop-blur`
 * + `bg-bone/80` pair creates the fade naturally because the page's bone
 * background sits behind the (initially transparent) header until scrolled.
 */
export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm bg-bone/80 border-b border-charcoal/5 transition-colors"
      style={{
        transitionDuration: "var(--dur-base)",
        transitionTimingFunction: "var(--ease-out-soft)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight link-underline"
        >
          {/* Placeholder — replace with the user's name on day one. */}
          Photography
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-charcoal/80 hover:text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
