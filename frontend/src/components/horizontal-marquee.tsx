"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotionPreference } from "./use-reduced-motion";

export function HorizontalMarquee({
  children,
  direction = "left",
  decorative = false,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  decorative?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], direction === "left" ? [12, -12] : [-12, 12]);

  return (
    <div aria-hidden={decorative || undefined} className="horizontal-mask" ref={ref}>
      <motion.div style={{ x: reduced ? 0 : x }}>{children}</motion.div>
    </div>
  );
}
