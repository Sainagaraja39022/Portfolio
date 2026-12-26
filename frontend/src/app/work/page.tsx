import { ApiError } from "../../components/api-error";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { WorkSections } from "../../components/work-sections";
import { getPortfolio } from "../../lib/api";

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const result = await getPortfolio();
  if (result.data === null) {
    return <ApiError message={result.error} />;
  }

  return (
    <>
      <SiteHeader />
      <main><WorkSections content={result.data} /></main>
      <SiteFooter />
    </>
  );
}
