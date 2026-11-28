import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <Reveal>
        <div className="section__head">
          <h2 className="section__title">Technical Skills</h2>
          <p className="section__sub">
            A toolkit built through hands-on development and continuous learning.
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="skills">
          {site.skills.map((group) => (
            <div key={group.label}>
              <h3 className={`skills__label tone-${group.tone}`}>{group.label}</h3>
              <div className="skills__items">
                {group.items.map((item) => (
                  <span key={item} className={`pill tone-${group.tone}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="stats">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <div className="stats__value">{stat.value}</div>
              <div className="stats__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
