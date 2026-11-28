import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal>
        <div className="section__head">
          <h2 className="section__title">
            <span aria-hidden="true">{"// "}</span>
            {site.about.heading}
          </h2>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <div className="about">
          <div className="about__body">
            {site.about.lines.map((line) => (
              <p key={line.slice(0, 24)}>{line}</p>
            ))}
          </div>
          <dl className="facts">
            {site.about.facts.map((fact) => (
              <div key={fact.k}>
                <dt>{fact.k}</dt>
                <dd>{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
