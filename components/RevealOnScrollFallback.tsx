"use client";

import { useEffect } from "react";

/**
 * Legacy-browser fallback for `.reveal-on-scroll`. Modern browsers
 * (Chrome/Edge 115+, Safari 17.4+) animate via native CSS
 * `animation-timeline: view()` — no JS ships there.
 *
 * Detection: if the browser doesn't expose `animation-timeline` on
 * `document.body.style`, mount this shim. It registers one
 * IntersectionObserver (threshold 0.1) and toggles `data-revealed="true"`
 * on every `.reveal-on-scroll` element as it enters the viewport.
 *
 * The CSS (in `globals.css`) gates the fade-up on `:not([data-revealed])`
 * skips for modern browsers — wait, no. The CSS always defines the
 * animation. The shim serves ONLY browsers without `animation-timeline`,
 * where the CSS `animation-timeline: view()` declaration is a no-op
 * and the element would render at the `from` state (opacity 0, shifted)
 * forever. To avoid that for legacy browsers, when this shim mounts it
 * also prepends a `<style>` that disables the animation-timeline and
 * instead shows elements as revealed-when-intersected.
 *
 * Total size < 0.5 KB gzipped. See Step 16's budget check.
 */
export function RevealOnScrollFallback() {
  useEffect(() => {
    const supports =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");
    if (supports) return; // modern browser, no shim needed

    // Inject a legacy-only stylesheet that replaces the native animation
    // with a JS-driven class toggle. Local-scoped via attribute selector.
    const style = document.createElement("style");
    style.textContent = `
      .reveal-on-scroll {
        animation: none !important;
        opacity: 0;
        transform: translate3d(0, 16px, 0);
        transition: opacity var(--dur-base) var(--ease-out-soft), transform var(--dur-base) var(--ease-out-soft);
      }
      .reveal-on-scroll[data-revealed="true"] {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }
      @media (prefers-reduced-motion: reduce) {
        .reveal-on-scroll {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-revealed", "true");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const els = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      style.remove();
    };
  }, []);

  return null;
}
