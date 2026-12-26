import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ApiError } from "../../../components/api-error";
import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { getPortfolio } from "../../../lib/api";
import { isConceptualProjectImage, isFullFrameProjectImage, isProjectScreenshot, isVehicleReferenceImage, vehicleReferenceGallery } from "../../../lib/project-images";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "single-plane-hud") {
    permanentRedirect("/work/gm-instrument-panel-cluster");
  }
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  const projects = result.data.projects;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }
  const projectIndex = projects.indexOf(project);
  const nextProject = projects[(projectIndex + 1) % projects.length] ?? project;

  return (
    <>
      <SiteHeader />
      <main className="case-study section-shell">
        <Link className="back-link" href="/work">
          <span aria-hidden="true">←</span> Back to projects
        </Link>
        <div className="case-heading">
          <div className="case-kicker">
            <span className="tag tag-accent">{project.category}</span>
            {project.period && <span className="mono">{project.period}</span>}
          </div>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>

        {project.image && (
          <figure className={`case-image${isVehicleReferenceImage(project.image) ? " case-image-vehicle" : ""}`}>
            {isVehicleReferenceImage(project.image) ? (
              <Image
                alt="Cadillac Escalade IQ cabin with wide dashboard displays, shown for context"
                width={1536}
                height={768}
                priority
                sizes="(max-width: 760px) 100vw, 90vw"
                src={project.image}
              />
            ) : (
              <Image
                alt={`${project.title} ${isConceptualProjectImage(project.image) ? "conceptual illustration" : "project image"}`}
                className={isFullFrameProjectImage(project.image) ? "project-full-image" : isProjectScreenshot(project.image) ? "project-screenshot" : undefined}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 90vw"
                src={project.image}
              />
            )}
            {isConceptualProjectImage(project.image) && (
              <figcaption>
                Conceptual illustration, not a product screenshot or verified
                architecture diagram.
              </figcaption>
            )}
            {isVehicleReferenceImage(project.image) && (
              <figcaption>Vehicle reference image for context, not a verified depiction of this project.</figcaption>
            )}
          </figure>
        )}

        <div className="case-layout">
          <div className="case-content">
            {project.problem && (
              <section className="case-section">
                <p className="eyebrow">01 · Problem</p>
                <h2>{project.problem}</h2>
              </section>
            )}
            {project.contributions.length > 0 && (
              <section className="case-section">
                <p className="eyebrow">02 · My contribution</p>
                <h2>Contributing to {project.title}.</h2>
                <ul className="case-list">
                  {project.contributions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}
            {project.approach && (
              <section className="case-section">
                <p className="eyebrow">03 · Approach</p>
                <h2>{project.approach}</h2>
              </section>
            )}
            {project.results && (
              <section className="case-section">
                <p className="eyebrow">04 · Result</p>
                <h2>{project.results}</h2>
              </section>
            )}
          </div>
          <aside className="case-sidebar">
            <p className="eyebrow">Tech stack</p>
            <div className="tag-row">
              {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            {project.metrics.length > 0 && (
              <div className="case-metrics">
                {project.metrics.map((metric) => <strong key={metric}>{metric}</strong>)}
              </div>
            )}
            {project.repository_url && (
              <a
                className="text-link"
                href={project.repository_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub repository ↗
              </a>
            )}
            {project.demo_url && (
              <a
                className="text-link"
                href={project.demo_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Live demo ↗
              </a>
            )}
          </aside>
        </div>

        {isVehicleReferenceImage(project.image) && (
          <section className="case-reference-gallery" aria-labelledby="vehicle-references">
            <h2 id="vehicle-references">Vehicle image references</h2>
            <p>These images provide visual context and do not verify specific project contributions.</p>
            <div className="case-reference-grid">
              {vehicleReferenceGallery.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              ))}
            </div>
          </section>
        )}

        <div className="next-project">
          <p className="eyebrow">Next project</p>
          <Link href={`/work/${nextProject.slug}`}>
            <span>
              <strong>{nextProject.title}</strong>
              <small>{nextProject.summary}</small>
            </span>
            <span className="next-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
