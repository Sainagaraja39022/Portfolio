import { AboutSections, EducationSections } from "../components/about-sections";
import { ApiError } from "../components/api-error";
import { ContactSection } from "../components/contact-section";
import { HeroSection } from "../components/hero/HeroSection";
import { SiteFooter } from "../components/site-footer";
import { WorkSections } from "../components/work-sections";
import { getPortfolio } from "../lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  return (
    <>
      <main>
        <HeroSection experience={result.data.profile.experience_years} />
        <div aria-label="Build, debug, test, optimize, deliver" className="engineering-marquee" role="img">
          <div aria-hidden="true" className="engineering-marquee-track">
            {[0, 1].map((copy) => (
              <div className="engineering-marquee-row" key={copy}>
                {["Build", "Debug", "Test", "Optimize", "Deliver"].map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="portfolio-content">
          <AboutSections content={result.data} embedded />
          <WorkSections content={result.data} embedded />
          <EducationSections content={result.data} />
          <ContactSection embedded />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
