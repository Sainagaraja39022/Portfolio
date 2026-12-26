import Image from "next/image";
import { ApiError } from "../../components/api-error";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { getPortfolio } from "../../lib/api";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  const { profile, principles, education, achievements, interests } = result.data;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="about-intro section-shell">
          <div className="about-headline">
            <p className="eyebrow">About me</p>
            <h1>
              From mechanical precision to <span>backend systems.</span>
            </h1>
          </div>
          <div className="about-copy">
            <p className="body-copy">{profile.summary}</p>
            <p>
              Starting with a Diploma in Mechanical Engineering taught me how
              physical systems fail and why tolerances matter. Moving into
              Computer Science at KL University and shipping production
              automotive UI across 40+ vehicle models sharpened my debugging
              discipline. Today, I&apos;m channeling that systems mindset into
              Java, Spring Boot, and backend engineering through structured DSA
              and architecture practice.
            </p>
          </div>
          <div className="about-visual">
            <Image
              alt="Sai Naga Raja working at a desk"
              className="cover-image"
              fill
              sizes="(max-width: 760px) 100vw, 62vw"
              src="/images/working-at-desk.png"
            />
          </div>
          <aside className="interests-card">
            <p className="eyebrow">Outside the IDE</p>
            <h2>Personal interests</h2>
            <ol>
              {interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ol>
          </aside>
        </section>

        <section className="about-principles section-shell">
          <div className="section-intro">
            <p className="eyebrow">Philosophy</p>
            <h2>Four habits I ship <span>every feature</span> with.</h2>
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

        <section className="education-section section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Education &amp; continuous learning</p>
              <h2>Academic foundation</h2>
            </div>
          </div>
          <div className="education-grid">
            {education.map((item, index) => (
              <article className="education-card" key={item.degree}>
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
          </div>
        </section>

        <section className="achievements-section section-shell">
          <p className="eyebrow">Verified achievements</p>
          <h2>Recognitions &amp; milestones</h2>
          <div className="achievement-list">
            {achievements.map((achievement, index) => (
              <article className="achievement-row" key={achievement.title}>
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
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
