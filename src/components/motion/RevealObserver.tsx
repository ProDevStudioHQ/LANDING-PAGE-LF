"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Runs every scroll reveal of the page (<Reveal>) with one IntersectionObserver.
// Its first report says where each element is, so nothing is measured by hand:
// only elements still below the screen are hidden, then faded in on scroll.
// What the visitor can already see is never hidden.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (el.dataset.reveal === "wait") {
            if (!e.isIntersecting) continue;
            el.dataset.reveal = "in";
            io.unobserve(el);
          } else if (!e.isIntersecting && e.boundingClientRect.top > window.innerHeight) {
            el.dataset.reveal = "wait";
          } else {
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll('[data-reveal=""]').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      // Never leave anything hidden (Strict Mode re-run, page change).
      document.querySelectorAll<HTMLElement>('[data-reveal="wait"]').forEach((el) => {
        el.dataset.reveal = "";
      });
    };
  }, [pathname]);

  return null;
}
