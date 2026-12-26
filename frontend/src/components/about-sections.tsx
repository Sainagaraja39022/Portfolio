import Image from "next/image";
import type { Portfolio } from "../lib/api";
import { HorizontalMarquee } from "./horizontal-marquee";
import { ScrollReveal } from "./scroll-reveal";
import { WordScrub } from "./word-scrub";

type AboutContent = Pick<
  Portfolio,
  "profile" | "principles" | "education" | "achievements" | "interests"
>;

export function AboutSections({
  content,
  embedded = false,
}: {
  content: AboutContent;
  embedded?: boolean;
}) {
  const { profile, principles, education, achievements, interests } = content;
  const Heading = embedded ? "h2" : "h1";
  const story = "Starting with a Diploma in Mechanical Engineering taught me how physical systems fail and why tolerances matter. Moving into Computer Science at KL University and shipping production automotive UI across 40+ vehicle models sharpened my debugging discipline. Today, I'm channeling that systems mindset into Java, Spring Boot, and backend engineering through structured DSA and architecture practice.";

  return (
    <>
      <section className="about-intro section-shell" id={embedded ? "about" : undefined}>
        <div className="about-lead">
          <div className="about-headline">
            <p className="eyebrow">About me</p>
            <Heading>
              From mechanical precision to <span>backend systems.</span>
            </Heading>
          </div>
          <div className="about-visual">
            <Image
              alt="Sai Naga Raja working at a desk"
              className="cover-image"
              fill
              sizes="(max-width: 760px) 100vw, 360px"
              src="/images/about-desk-portrait.png"
            />
          </div>
        </div>
        <div className="about-details">
          <WordScrub paragraphs={[profile.summary, story]} />
          <aside className="interests-card">
            <p className="eyebrow">Outside the IDE</p>
            <h2>Personal interests</h2>
            <ol>
              {interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ol>
          </aside>
        </div>
      </section>

      <section className="about-principles section-shell">
        <div className="section-intro">
          <p className="eyebrow">Philosophy</p>
          <h2>Four habits I ship <span>every feature</span> with.</h2>
        </div>
        <ScrollReveal className="principles-grid">
          {principles.map((principle, index) => (
            <article className="principle" data-reveal key={principle.title}>
              <span className="mono">{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </ScrollReveal>
      </section>

      <section className="education-section section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Education &amp; continuous learning</p>
            <HorizontalMarquee direction="right"><h2>Academic foundation</h2></HorizontalMarquee>
          </div>
        </div>
        <ScrollReveal className="education-grid">
          {education.map((item, index) => (
            <article className="education-card" data-reveal key={item.degree}>
              <p className="eyebrow">
                {index === 0 ? "Undergraduate" : index === 1 ? "Diploma" : "Specialization"}
              </p>
              <h3>{item.degree}</h3>
              {item.institution && <p>{item.institution}</p>}
              {item.details && <p>{item.details}</p>}
              <div className="education-meta">
                <strong>{item.grade ?? (item.completion_year ? String(item.completion_year) : "Learning journey")}</strong>
                {item.completion_year && <span>{item.completion_year}</span>}
              </div>
            </article>
          ))}
        </ScrollReveal>
      </section>

      <section className="achievements-section section-shell">
        <p className="eyebrow">Verified achievements</p>
        <h2>Recognitions &amp; milestones</h2>
        <ScrollReveal className="achievement-list">
          {achievements.map((achievement, index) => (
            <article className="achievement-row" data-reveal key={achievement.title}>
              <span className="mono">
                {String(index + 1).padStart(2, "0")} · {achievement.category}
              </span>
              <div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>
              {achievement.verification_url && (
                <a
                  className="text-link"
                  href={achievement.verification_url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View credential ↗
                </a>
              )}
            </article>
          ))}
        </ScrollReveal>
      </section>
    </>
  );
}
