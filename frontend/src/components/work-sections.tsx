import type { Portfolio } from "../lib/api";
import { DecorativeIllustration } from "./decorative-illustration";
import { HorizontalMarquee } from "./horizontal-marquee";
import { ProjectHeading, ProjectScroll } from "./project-scroll";
import { ScrollReveal } from "./scroll-reveal";
import { SkillMarquee } from "./skill-marquee";

type WorkContent = Pick<Portfolio, "profile" | "experience" | "projects" | "skills">;

export function WorkSections({
  content,
  embedded = false,
}: {
  content: WorkContent;
  embedded?: boolean;
}) {
  const { profile, experience, projects, skills } = content;
  const applications = [
    { title: "Production Engineering", description: "C++/OOP, HMI development, performance optimization, debugging, validation and code quality." },
    { title: "Java & Backend", description: "Ongoing Core Java and DSA learning, Spring Boot fundamentals and academic API and database projects." },
    { title: "AI & Automation", description: "Structured training in LLMs, prompting, RAG, AI agents, multi-agent systems and workflow automation." },
  ];
  const Heading = embedded ? "h2" : "h1";

  return (
    <>
      <section className="work-experience section-shell" id={embedded ? "work" : undefined}>
        <div className="section-intro">
          <div className="work-intro-copy">
            <p className="eyebrow">Work experience</p>
            <Heading>{profile.experience_years} of <span>production software engineering.</span></Heading>
            <p>Quest Global · Client: General Motors (Hyderabad).</p>
          </div>
          <DecorativeIllustration className="work-circuit-art" variant="circuit" />
        </div>
        <ScrollReveal className="experience-list">
          {experience.map((job) => (
            <details className="experience-item" data-reveal key={job.role} open>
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
          <div className="project-heading-meta">
            <DecorativeIllustration className="project-arrow-art" variant="arrow" />
            <span className="tag tag-accent">All ({projects.length})</span>
          </div>
        </div>
        <ProjectScroll projects={projects} />
      </section>

      <section className="capabilities-section section-shell" id="skills">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Technical skills &amp; open source</p>
            <HorizontalMarquee direction="right"><h2>Tools &amp; Technologies</h2></HorizontalMarquee>
          </div>
        </div>
        <SkillMarquee skills={skills.map((skill) => skill.name)} />
        <h3>How I Apply My Skills</h3>
        <ScrollReveal className="capabilities-grid">
          {applications.map((item) => (
            <article className="capability-card" data-reveal key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </ScrollReveal>
      </section>
    </>
  );
}
