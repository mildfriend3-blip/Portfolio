import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__backdrop" src={site.backdrop} alt="" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__glow hero__glow--violet" aria-hidden="true" />
      <div className="hero__glow hero__glow--amber" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__stage">
          <span className="hero__halo" aria-hidden="true" />
          <span className="hero__halo hero__halo--2" aria-hidden="true" />
          <span className="hero__ringdash" aria-hidden="true" />
          <div className="hero__disc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.avatar} alt={site.name} width={880} height={880} />
          </div>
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
