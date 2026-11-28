import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__photo" src={site.avatar} alt="" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__glow hero__glow--violet" aria-hidden="true" />
      <div className="hero__glow hero__glow--amber" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__portrait">
          <span className="hero__ring hero__ring--outer" aria-hidden="true" />
          <span className="hero__ring hero__ring--inner" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero__avatar"
            src={site.avatar}
            alt={`${site.name} avatar`}
            width={288}
            height={288}
          />
        </div>

        <p className="hero__eyebrow">{site.tagline}</p>
        <h1 className="hero__name">
          {site.name}
          <span>.</span>
        </h1>
        <p className="hero__role">{site.role}</p>
        <div className="hero__meta">
          <span className="chip">{site.education}</span>
          <span className="chip">{site.location}</span>
        </div>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects">
            View projects
          </a>
          <a className="btn btn--ghost" href={`mailto:${site.email}`}>
            Get in touch
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#about">
        scroll
      </a>
    </section>
  );
}
