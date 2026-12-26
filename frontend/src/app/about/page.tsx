import { AboutSections } from "../../components/about-sections";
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

  return (
    <>
      <SiteHeader />
      <main><AboutSections content={result.data} /></main>
      <SiteFooter />
    </>
  );
}
