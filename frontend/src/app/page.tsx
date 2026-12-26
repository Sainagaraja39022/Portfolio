import { AboutSections } from "../components/about-sections";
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
        <HeroSection />
        <div className="portfolio-content">
          <AboutSections content={result.data} embedded />
          <WorkSections content={result.data} embedded />
          <ContactSection embedded />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
