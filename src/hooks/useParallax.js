import { useEffect, useRef } from "react";

/**
 * useParallax
 * Attaches a passive scroll listener that translates a target element
 * at `speed` ratio relative to the viewport scroll position.
 *
 * speed: 0 = no movement (fixed), 1 = moves with page, 0.4 = classic parallax
 * direction: "up" (moves up as you scroll down) | "down"
 */
export default function useParallax(speed = 0.4, direction = "up") {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const rect = el.parentElement.getBoundingClientRect();
      const scrolled = window.scrollY;
      const offset = (scrolled + rect.top + scrolled) * speed;
      const y = direction === "up" ? -offset * 0.18 : offset * 0.18;
      el.style.transform = `translateY(${y}px) scale(1.15)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed, direction]);

  return ref;
}
