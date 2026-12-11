import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// Fades an element in once, on page load or when scrolled to.
// Does nothing for people who prefer reduced motion.
export function useReveal(ref: RefObject<HTMLElement | null>, onScroll = false) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el,
        { y: -16, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, ease: "power2.out", clearProps: "transform",
          scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
        });
    });
    return () => mm.revert();
  }, [ref, onScroll]);
}
