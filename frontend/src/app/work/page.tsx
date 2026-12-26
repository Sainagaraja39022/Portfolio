import { ApiError } from "../../components/api-error";
import { ProjectCard } from "../../components/project-card";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { getPortfolio } from "../../lib/api";

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  const { experience, projects, skills } = result.data;
  const skillGroups = [...new Set(skills.map((skill) => skill.category))];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="work-experience section-shell">
          <div className="section-intro">
            <p className="eyebrow">Work experience</p>
            <h1>2.5 years in <span>production C++.</span></h1>
            <p>
              People Tech Group · Client: General Motors (Hyderabad). Expanding
              each role for scope and impact.
            </p>
          </div>
          <div className="experience-list">
            {experience.map((job) => (
              <details className="experience-item" key={job.role} open={job.current}>
                <summary>
                  <span className="mono">{job.period}</span>
                  <span className="experience-role">
                    <strong>{job.role}</strong>
                    <span>{job.organization}</span>
                  </span>
                  <span className="disclosure-icon" aria-hidden="true">⌄</span>
                </summary>
                <div className="experience-detail">
                  <p>{job.summary}</p>
                  <ul>
                    {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="tag-row">
                    {job.technologies.map((technology) => (
                      <span className="tag" key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="work-projects section-shell" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2>Engineering case studies</h2>
            </div>
            <span className="tag tag-accent">All ({projects.length})</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section className="capabilities-section section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Technical skills &amp; open source</p>
              <h2>Capabilities matrix</h2>
            </div>
          </div>
          <div className="capabilities-grid">
            {skillGroups.map((group) => (
              <article className="capability-card" key={group}>
                <h3>{group}</h3>
                <div className="tag-row">
                  {skills
                    .filter((skill) => skill.category === group)
                    .map((skill) => <span className="tag" key={skill.name}>{skill.name}</span>)}
                </div>
              </article>
            ))}
            <article className="capability-card capability-github">
              <h3>GitHub repositories</h3>
              <p>
                Repository links will appear here once public project URLs are
                supplied.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
