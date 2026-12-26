import { AssistantChat } from "../../components/assistant-chat";
import { ContactForm } from "../../components/contact-form";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page section-shell">
        <section className="contact-hero">
          <div className="contact-status">
            <span className="availability-dot" />
            Open to opportunities · Hyderabad, IST
          </div>
          <p className="eyebrow">Contact</p>
          <h1>
            Let&apos;s build something <span>meaningful.</span>
          </h1>
          <p className="contact-lede">
            Hiring for a Java Backend or Software Developer role? Share role
            details or interview timelines below.
          </p>
        </section>

        <section className="contact-layout">
          <div className="contact-form-wrap">
            <h2>Send a message</h2>
            <p>
              The contact API sends your message by email. Delivery status is
              shown after submission.
            </p>
            <ContactForm />
          </div>
          <AssistantChat />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
