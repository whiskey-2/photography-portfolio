/**
 * Optional project description block, prose-flavoured, single-element
 * reveal. No stagger — it's one block.
 */
export function ProjectIntro({ bodyHtml }: { bodyHtml?: string }) {
  if (!bodyHtml) return null;
  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 my-16 reveal-on-scroll">
      <div
        className="prose prose-stone prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </section>
  );
}
