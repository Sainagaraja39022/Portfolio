import type { Portfolio } from "../lib/api";
import { HorizontalMarquee } from "./horizontal-marquee";
import { ProjectHeading, ProjectScroll } from "./project-scroll";
import { ScrollReveal } from "./scroll-reveal";
import { SkillMarquee } from "./skill-marquee";

type WorkContent = Pick<Portfolio, "experience" | "projects" | "skills">;

export function WorkSections({
  content,
  embedded = false,
}: {
  content: WorkContent;
  embedded?: boolean;
}) {
  const { experience, projects, skills } = content;
  const skillGroups = [...new Set(skills.map((skill) => skill.category))];
  const Heading = embedded ? "h2" : "h1";

  return (
    <>
      <section className="work-experience section-shell" id={embedded ? "work" : undefined}>
        <div className="section-intro">
          <p className="eyebrow">Work experience</p>
          <Heading>2.5 years in <span>production C++.</span></Heading>
          <p>
            People Tech Group · Client: General Motors (Hyderabad).
            {!embedded && " Expand each role for scope and impact."}
          </p>
        </div>
        <ScrollReveal className="experience-list">
          {experience.map((job) => (
            <details className="experience-item" data-reveal key={job.role} open={embedded || job.current}>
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
        </ScrollReveal>
      </section>

      <section className="work-projects section-shell" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected projects</p>
            <ProjectHeading />
          </div>
          <span className="tag tag-accent">All ({projects.length})</span>
        </div>
        <ProjectScroll projects={projects} />
      </section>

      <section className="capabilities-section section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Technical skills &amp; open source</p>
            <HorizontalMarquee direction="right"><h2>Capabilities matrix</h2></HorizontalMarquee>
          </div>
        </div>
        <SkillMarquee skills={skills.map((skill) => skill.name)} />
        <ScrollReveal className="capabilities-grid">
          {skillGroups.map((group) => (
            <article className="capability-card" data-reveal key={group}>
              <h3>{group}</h3>
              <div className="tag-row">
                {skills
                  .filter((skill) => skill.category === group)
                  .map((skill) => <span className="tag" key={skill.name}>{skill.name}</span>)}
              </div>
            </article>
          ))}
          <article className="capability-card capability-github" data-reveal>
            <h3>GitHub repositories</h3>
            <p>
              Repository links will appear here once public project URLs are
              supplied.
            </p>
          </article>
        </ScrollReveal>
      </section>
    </>
  );
}
