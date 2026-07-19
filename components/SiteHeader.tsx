import Link from "next/link";

const NAV = [
  { href: "/projects", label: "work" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
] as const;

/**
 * Mersi-style ultra-minimal header. Lowercase nav, no borders, no chrome.
 * Transparent at the top of the page so the hero image sits full-bleed;
 * the bone/80 backdrop-blur kicks in only after the user scrolls.
 * Tiny vertical footprint — the photos are the page, not the header.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] bg-transparent">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-base tracking-tight link-underline lowercase"
        >
          {/* Placeholder — replace with the photographer's name on day one. */}
          photography
        </Link>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.18em]">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-charcoal/70 hover:text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
