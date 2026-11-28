import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal>
        <div className="contact__inner">
          <h2 className="contact__title">{site.contact.heading}</h2>
          <p className="contact__sub">{site.contact.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="btn btn--ghost" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <p className="contact__note">
            &ldquo;Can spend hours hunting a subtle security misconfiguration.&rdquo;
          </p>
        </div>
      </Reveal>
    </section>
  );
}
