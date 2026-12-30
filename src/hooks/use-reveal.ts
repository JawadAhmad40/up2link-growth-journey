import { useEffect, type CSSProperties } from "react";

/** Spread on an element to fade it up when it first scrolls into view; `i` staggers siblings. */
export function reveal(i = 0) {
  return { "data-reveal": "", style: { "--i": i } as CSSProperties };
}

/**
 * Plays the scroll entrance for every element marked with `reveal()`. Elements already on screen
 * when this starts are left alone, so nothing flickers after the page hydrates.
 */
export function useReveal() {
  useEffect(() => {
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (started) entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
      started = true;
    });
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
