import Image from "next/image";
import Link from "next/link";
import { ApiError } from "../components/api-error";
import { ProjectCard } from "../components/project-card";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { getPortfolio } from "../lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  const { profile, principles, projects } = result.data;
  const featuredProjects = projects.filter((project) =>
    ["single-plane-hud", "banking-management-system"].includes(project.slug),
  );

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-topline">
            <p><span className="mono">00</span> Hi, I&apos;m Sai</p>
            <span className="availability">
              <span className="availability-dot" />
              {profile.availability}
            </span>
          </div>
          <h1 id="hero-title">{profile.name}</h1>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Software developer · C++ &amp; backend engineering</p>
              <h2>
                I build reliable software and solve complex engineering problems.
              </h2>
              <p className="body-copy">{profile.summary}</p>
              <div className="button-row">
                <Link className="button button-primary" href="/work">
                  Explore my work <span aria-hidden="true">↗</span>
                </Link>
                <Link className="button button-outline" href="/contact">
                  Get in touch
                </Link>
              </div>
            </div>
            <div className="hero-portrait">
              <Image
                alt="Portrait of Sai Naga Raja"
                className="portrait-image"
                fill
                priority
                sizes="(max-width: 760px) 48vw, 220px"
                src="/images/portrait.png"
              />
            </div>
            <aside className="hero-metrics" aria-label="Career snapshot">
              <p className="eyebrow">Currently · {profile.location}</p>
              <h3>{profile.current_role}</h3>
              <div className="metric-row">
                <div>
                  <strong>{profile.experience_years}</strong>
                  <span>Years experience</span>
                </div>
                <div>
                  <strong>{profile.vehicle_models}</strong>
                  <span>Vehicle models</span>
                </div>
                <div>
                  <strong>{profile.coverage_improvement}</strong>
                  <span>Coverage gain</span>
                </div>
              </div>
              <Link className="text-link" href="/work">
                View experience <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </div>
        </section>

        <div className="skills-marquee" aria-label="Technical skills">
          <div className="marquee-track" aria-hidden="true">
            <span>C++</span><b>✦</b><span>DSA</span><b>✦</b>
            <span>SPRING BOOT</span><b>✦</b><span>GIT</span><b>✦</b>
            <span>JENKINS</span><b>✦</b><span>C++</span><b>✦</b>
            <span>DSA</span><b>✦</b><span>SPRING BOOT</span><b>✦</b>
            <span>GIT</span><b>✦</b><span>JENKINS</span><b>✦</b>
          </div>
        </div>

        <section className="approach-section section-shell">
          <div className="section-intro">
            <p className="eyebrow">About &amp; approach</p>
            <h2>How I approach <span>engineering.</span></h2>
            <Link className="text-link" href="/about">
              Read my story <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="principles-grid">
            {principles.map((principle, index) => (
              <article className="principle" key={principle.title}>
                <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="selected-work section-shell" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Production systems &amp; <span>backend builds.</span></h2>
            </div>
            <Link className="text-link" href="/work">
              View all projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="project-grid project-grid-featured">
            {featuredProjects.map((project) => (
              <ProjectCard featured key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section className="closing-cta">
          <p className="eyebrow">Open to meaningful work</p>
          <h2>Let&apos;s build something meaningful.</h2>
          <p>
            Open to software developer and Java backend engineering
            opportunities in Hyderabad and beyond.
          </p>
          <Link className="button button-primary" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
