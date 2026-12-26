import { ContactSection } from "../../components/contact-section";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main><ContactSection /></main>
      <SiteFooter />
    </>
  );
}
