"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { Project } from "@/lib/projects";

/**
 * Project gallery: CSS grid of all images, fade-up reveal with a 40ms
 * stagger across the first 12 tiles (beyond: in unison).
 *
 * Click opens the lightbox at that index. Lightbox open is not animated
 * (instant swap) to keep focus on the image. Keyboard arrows + Esc,
 * swipe on touch, handled by `yet-another-react-lightbox`.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState<number>(-1); // -1 = closed

  const openAt = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(-1), []);

  const slides = project.gallery.map((src, i) => ({
    src,
    alt: `${project.title} — image ${i + 1} of ${project.gallery.length}`,
    width: project.galleryDimensions[i]?.width ?? 1600,
    height: project.galleryDimensions[i]?.height ?? 1067,
  }));

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 my-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 [grid-auto-flow:dense]">
          {project.gallery.map((src, i) => {
            const dims = project.galleryDimensions[i] ?? {
              width: 1600,
              height: 1067,
            };
            return (
              <button
                key={src + i}
                type="button"
                onClick={() => openAt(i)}
                aria-label={`Open image ${i + 1} of ${project.gallery.length} in lightbox`}
                className="reveal-on-scroll group relative block w-full overflow-hidden rounded-sm bg-charcoal/5"
                data-i={String(i % 12)}
                style={{ "--i": i % 12 } as React.CSSProperties}
              >
                <Image
                  src={src}
                  alt={`${project.title} — image ${i + 1}`}
                  width={dims.width}
                  height={dims.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  loading="lazy"
                  className="w-full h-auto object-cover aspect-[3/2] transition-transform duration-[var(--dur-deliberate)] ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
                />
              </button>
            );
          })}
        </div>
      </section>

      <Lightbox
        open={index >= 0}
        index={Math.max(0, index)}
        slides={slides}
        close={close}
        carousel={{ padding: "0px" }}
        controller={{ closeOnBackdropClick: true }}
        styles={{
          container: { backgroundColor: "rgba(26, 24, 22, 0.95)" },
        }}
      />
    </>
  );
}
