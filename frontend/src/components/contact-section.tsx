import Image from "next/image";
import { AssistantChat } from "./assistant-chat";
import { ContactForm } from "./contact-form";
import { ContactBadge, DecorativeIllustration } from "./decorative-illustration";

export function ContactSection({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";

  return (
    <div className="contact-page section-shell" id={embedded ? "contact" : undefined}>
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <div className="contact-status">
            <span className="availability-dot" />
            Open to opportunities · Hyderabad, IST
          </div>
          <p className="eyebrow">Contact</p>
          <Heading>
            Let&apos;s build <span>reliable software together.</span>
          </Heading>
          <p className="contact-lede">
            I&apos;m open to Java backend and software development roles. If my
            experience aligns with your team, I&apos;d be happy to connect.
          </p>
          <div className="contact-actions">
            <nav aria-label="Contact and profile links" className="contact-links">
              <a href="mailto:sainagaraja03@gmail.com">Email ↗</a>
              <a href="https://www.linkedin.com/in/sainagaraja/" rel="noopener noreferrer" target="_blank">LinkedIn ↗</a>
              <a href="https://github.com/Sainagaraja39022" rel="noopener noreferrer" target="_blank">GitHub ↗</a>
              <a href="/Sai_Naga_Raja_SDE.pdf" rel="noopener noreferrer" target="_blank">View Resume ↗</a>
            </nav>
            <ContactBadge />
            <DecorativeIllustration className="contact-engineering-art" variant="terminal" />
          </div>
        </div>
        <Image
          alt="Illustration of Sai Naga Raja with a waving robot"
          className="contact-portrait"
          height={450}
          src="/images/contact-robot.png"
          width={360}
        />
      </section>

      <section className="contact-layout">
        <div className="contact-form-wrap" id="contact-form">
          <h2>Send a message</h2>
          <p>
            Share a little about your opportunity or idea.
          </p>
          <ContactForm />
        </div>
        <AssistantChat />
      </section>

    </div>
  );
}
