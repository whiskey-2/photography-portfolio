import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAbout } from "@/lib/about";

export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAbout();
  return {
    title: about.title,
    description: "About the photographer — what I shoot and how I work.",
  };
}

const SHOOT_LIST = ["Nature", "Street", "Sports"] as const;

export default async function AboutPage() {
  const about = await getAbout();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-8 reveal-on-scroll">
        {about.title}
      </h1>

      <figure className="mb-10 reveal-on-scroll">
        <div className="relative w-full aspect-[4/5] max-w-sm overflow-hidden rounded-sm bg-charcoal/5">
          <Image
            src="/portrait.jpg"
            alt="Portrait of the photographer"
            fill
            sizes="(min-width: 640px) 384px, 100vw"
            className="object-cover"
          />
        </div>
        {/* README documents swapping public/portrait.jpg for a real JPEG. */}
        <figcaption className="text-xs text-muted mt-2">
          Placeholder portrait — replace at <code>public/portrait.jpg</code>.
        </figcaption>
      </figure>

      <div
        className="prose prose-stone prose-lg max-w-none reveal-on-scroll"
        dangerouslySetInnerHTML={{ __html: about.bodyHtml }}
      />

      <section className="mt-12 reveal-on-scroll">
        <h2 className="font-serif text-2xl mb-3">What I shoot</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-charcoal">
          {SHOOT_LIST.map((s) => (
            <li key={s} className="text-lg">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 reveal-on-scroll">
        <p className="font-serif text-2xl text-charcoal">
          Want to work together?
        </p>
        <Link
          href="/contact"
          className="link-underline inline-block mt-3 text-sm uppercase tracking-wider text-accent"
        >
          Get in touch →
        </Link>
      </section>
    </div>
  );
}
