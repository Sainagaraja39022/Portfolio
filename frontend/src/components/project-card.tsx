"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "../lib/api";
import { isConceptualProjectImage, isFullFrameProjectImage, isProjectScreenshot, isVehicleReferenceImage } from "../lib/project-images";
import { useReducedMotionPreference } from "./use-reduced-motion";

export function ProjectCard({
  project,
  featured = false,
  index,
}: {
  project: Project;
  featured?: boolean;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress: revealProgress } = useScroll({ target: ref, offset: ["start end", "start 80%"] });
  const { scrollYProgress: imageProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(revealProgress, [0, 1], [index % 2 === 0 ? "-3%" : "3%", "0%"]);
  const y = useTransform(revealProgress, [0, 1], [18, 0]);
  const opacity = useTransform(revealProgress, [0, 1], [0.94, 1]);
  const imageY = useTransform(imageProgress, [0, 1], ["-3%", "3%"]);

  return (
    <motion.article
      className={`project-card${featured ? " project-card-featured" : ""}`}
      ref={ref}
      style={{ x: reduced ? "0%" : x, y: reduced ? 0 : y, opacity: reduced ? 1 : opacity }}
    >
      <Link
        className="project-image"
        href={`/work/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
      >
        {project.image ? (
          <motion.div
            className={`project-image-motion${isFullFrameProjectImage(project.image) ? " project-image-static" : ""}`}
            style={{ y: reduced || isFullFrameProjectImage(project.image) ? "0%" : imageY }}
          >
            <Image
              src={project.image}
              alt={isVehicleReferenceImage(project.image) ? "Cadillac Escalade IQ cabin with wide dashboard displays, shown for context" : `${project.title} ${isConceptualProjectImage(project.image) ? "conceptual illustration" : "project visual"}`}
              className={isFullFrameProjectImage(project.image) ? "project-full-image" : isProjectScreenshot(project.image) ? "project-screenshot" : undefined}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </motion.div>
        ) : (
          <span className="image-placeholder">{project.title}</span>
        )}
        {isConceptualProjectImage(project.image) && <span className="project-image-label">Conceptual illustration</span>}
        {isVehicleReferenceImage(project.image) && <span className="project-image-label">Vehicle reference image</span>}
      </Link>
      <div className="project-card-body">
        <div className="project-meta">
          <span className="tag tag-accent">{project.category}</span>
          <span className="mono">{project.tags.join(" · ")}</span>
        </div>
        <h3>
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <Link className="text-link" href={`/work/${project.slug}`}>
          Read case study <span aria-hidden="true">↗</span>
        </Link>
        {project.repository_url && (
          <a className="text-link project-repository" href={project.repository_url} rel="noopener noreferrer" target="_blank">
            GitHub repository <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.demo_url && (
          <a className="text-link project-repository" href={project.demo_url} rel="noopener noreferrer" target="_blank">
            Live demo <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
