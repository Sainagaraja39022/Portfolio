"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach((item) => {
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.classList.add("reveal-pending");
        observer.observe(item);
      }
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => {
        item.classList.remove("reveal-pending");
      });
    };
  }, []);

  return <div className={className} ref={ref}>{children}</div>;
}
