import Image from "next/image";
import type { Portfolio } from "../lib/api";
import { DecorativeIllustration } from "./decorative-illustration";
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
  const { profile, principles, interests } = content;
  const Heading = embedded ? "h2" : "h1";

  return (
    <>
      <section className="about-intro section-shell" id={embedded ? "about" : undefined}>
        <div className="about-lead">
          <div className="about-headline">
            <p className="eyebrow">About me</p>
            <Heading>
              From engineering fundamentals to <span>reliable software.</span>
            </Heading>
          </div>
          <div className="about-portrait-row">
            <div className="about-visual">
              <Image
                alt="Sai Naga Raja working at a desk"
                className="cover-image"
                fill
                sizes="(max-width: 760px) 100vw, 430px"
                src="/images/about-desk-portrait.png"
              />
            </div>
            <DecorativeIllustration className="about-code-art" variant="code" />
          </div>
        </div>
        <div className="about-details">
          <p className="about-experience">{profile.experience_years} of professional software experience</p>
          <WordScrub paragraphs={[profile.summary]} />
          <aside className="interests-card">
            <div className="interests-content">
              <p className="eyebrow">Building on the foundation</p>
              <h2>Currently learning</h2>
              <ol>
                {interests.map((interest) => (
                  <li key={interest}>
                    <svg aria-hidden="true" className="interest-sparkle" viewBox="0 0 16 16">
                      <path d="M8 1.5c.6 3.5 2 4.9 5.5 5.5C10 7.6 8.6 9 8 12.5 7.4 9 6 7.6 2.5 7 6 6.4 7.4 5 8 1.5Z" fill="currentColor" />
                      <path d="M13 10.5v3m-1.5-1.5h3" fill="none" stroke="currentColor" strokeLinecap="round" />
                    </svg>
                    <span>{interest}</span>
                  </li>
                ))}
              </ol>
            </div>
            <DecorativeIllustration className="learning-orbit-art" variant="orbit" />
          </aside>
        </div>
      </section>

      <section className="about-principles section-shell">
        <div className="section-intro">
          <p className="eyebrow">Philosophy</p>
          <h2>How I Approach <span>Engineering</span></h2>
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

      {!embedded && <EducationSections content={content} />}
    </>
  );
}

export function EducationSections({
  content: { education, achievements },
}: {
  content: Pick<Portfolio, "education" | "achievements">;
}) {
  return (
    <>
      <section className="education-section section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Education &amp; continuous learning</p>
            <HorizontalMarquee direction="right"><h2>Education &amp; Continuous Learning</h2></HorizontalMarquee>
          </div>
        </div>
        <ScrollReveal className="education-grid">
          {education.map((item, index) => (
            <article className="education-card" data-reveal key={item.degree}>
              <p className="eyebrow">
                {index === 0 ? "Bachelor's Degree" : index === 1 ? "Diploma" : "Professional Development"}
              </p>
              <h3>{item.degree}</h3>
              {item.institution && <p>{item.institution}</p>}
              {item.details && <p>{item.details}</p>}
              <div className="education-meta">
                <strong>{item.grade ?? "Currently learning"}</strong>
                {item.completion_year && <span>{item.completion_year}</span>}
              </div>
            </article>
          ))}
        </ScrollReveal>
      </section>

      <section className="achievements-section section-shell">
        <p className="eyebrow">Achievements &amp; publication</p>
        <h2>Awards, Certifications &amp; Research</h2>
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
                  {achievement.category === "Award" ? "View Certificate" : "View Publication"} ↗
                </a>
              )}
            </article>
          ))}
        </ScrollReveal>
      </section>
    </>
  );
}
