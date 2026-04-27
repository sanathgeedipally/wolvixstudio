import { useEffect, useRef } from "react";

/**
 * useScrollReveal
 * Adds .is-visible to the returned ref's element (and its children
 * with class "reveal-child") when it enters the viewport.
 *
 * Usage:
 *   const ref = useScrollReveal();
 *   <section ref={ref} className="reveal">...</section>
 *
 * CSS needed in index.css:
 *   .reveal          { opacity: 0; transform: translateY(28px); transition: opacity .55s ease, transform .55s ease; }
 *   .reveal.is-visible { opacity: 1; transform: translateY(0); }
 *   .reveal-child    { opacity: 0; transform: translateY(20px); transition: opacity .5s ease, transform .5s ease; }
 *   .reveal-child.is-visible { opacity: 1; transform: translateY(0); }
 */
export default function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          // Stagger children
          el.querySelectorAll(".reveal-child").forEach((child, i) => {
            setTimeout(() => child.classList.add("is-visible"), i * 90);
          });
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -48px 0px" },
    );

    if (el) {
      el.classList.add("is-visible"); // fallback
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
