import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <Reveal>
        <div className="section__head">
          <h2 className="section__title">Featured Projects</h2>
          <p className="section__sub">
            Security, AI and full-stack builds — all open source on GitHub.
          </p>
        </div>
      </Reveal>

      <div className="projects">
        {site.projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 70}>
            <article className="project">
              <h3 className="project__name">{project.name}</h3>
              <div className="project__stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <p className="project__desc">{project.description}</p>
              <div className="project__links">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    Source code &rarr;
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live demo &rarr;
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
