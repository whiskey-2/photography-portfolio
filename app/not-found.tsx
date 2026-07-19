import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-serif text-7xl sm:text-9xl text-charcoal">404</p>
      <p className="mt-4 text-muted max-w-md">
        That page isn&apos;t here. It may have moved, or the link may be wrong.
      </p>
      <Link
        href="/"
        className="link-underline inline-block mt-8 text-sm uppercase tracking-wider text-charcoal"
      >
        Back home →
      </Link>
    </section>
  );
}
