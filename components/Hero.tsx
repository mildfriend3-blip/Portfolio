"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const render = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      el.style.setProperty("--rx", `${curY.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${curX.toFixed(2)}deg`);
      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 12; // rotateY: left/right
      targetY = -ny * 9; // rotateX: up/down
      kick();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      kick();
    };

    const onScroll = () => {
      const depth = Math.min(window.scrollY / window.innerHeight, 1);
      el.style.setProperty("--depth", depth.toFixed(3));
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__stage" aria-hidden="true">
        <div className="hero__plate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__photo" src={site.backdrop} alt="" />
          <span className="hero__orbit" />
          <span className="hero__orbit hero__orbit--2" />
        </div>
      </div>

      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__glow hero__glow--violet" aria-hidden="true" />
      <div className="hero__glow hero__glow--amber" aria-hidden="true" />

      <div className="hero__text">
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
