import Image from "next/image";
import Link from "next/link";
import type { Project } from "../lib/api";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <Link
        className="project-image"
        href={`/work/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} project visual`}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        ) : (
          <span className="image-placeholder">{project.title}</span>
        )}
      </Link>
      <div className="project-card-body">
        <div className="project-meta">
          <span className="tag tag-accent">{project.category}</span>
          <span className="mono">{project.tags.slice(0, 3).join(" · ")}</span>
        </div>
        <h3>
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <Link className="text-link" href={`/work/${project.slug}`}>
          Read case study <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
