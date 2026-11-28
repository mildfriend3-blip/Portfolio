import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <Reveal>
        <div className="section__head">
          <h2 className="section__title">Experience &amp; Impact</h2>
          <p className="section__sub">
            Professional and self-directed work where I have shipped something that runs.
          </p>
        </div>
      </Reveal>

      <div className="xp">
        {site.experience.map((role, i) => (
          <Reveal key={role.title} delay={i * 70}>
            <article className="xp__card">
              <div className="xp__top">
                <h3 className="xp__title">{role.title}</h3>
                <span className="xp__period">{role.period}</span>
              </div>
              <p className="xp__org">{role.org}</p>
              <ul className="xp__list">
                {role.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 28)}>{bullet}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
