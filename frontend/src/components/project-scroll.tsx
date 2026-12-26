"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "../lib/api";
import { ProjectCard } from "./project-card";
import { useReducedMotionPreference } from "./use-reduced-motion";

export function ProjectHeading() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 65%"] });
  const y = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="project-heading-mask" ref={ref}>
      <motion.h2 style={{ y: reduced ? "0%" : y, opacity: reduced ? 1 : opacity }}>
        Engineering case studies
      </motion.h2>
    </div>
  );
}

export function ProjectScroll({ projects }: { projects: Project[] }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <ProjectCard index={index} key={project.slug} project={project} />
      ))}
    </div>
  );
}
