import Link from "next/link";

/** Small contact CTA at the foot of a project case study. */
export function ContactCTA() {
  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 my-16 text-center reveal-on-scroll">
      <p className="font-serif text-2xl sm:text-3xl text-charcoal">
        Want a shoot like this?
      </p>
      <Link
        href="/contact"
        className="link-underline inline-block mt-3 text-sm uppercase tracking-wider text-accent"
      >
        Get in touch →
      </Link>
    </section>
  );
}
