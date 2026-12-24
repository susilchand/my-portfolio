import Image from "next/image";
import { profile, stats } from "@/lib/data";
import { ArrowRight, ArrowUpRight, BrandIcon, Download } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-aura" aria-hidden="true" />

      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="status-pill" data-reveal>
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
            <span className="status-sep" aria-hidden="true">
              /
            </span>
            <span className="status-muted">{profile.shortLocation}</span>
          </p>

          <h1 data-reveal style={{ "--delay": "60ms" }}>
            Thoughtful code.
            <br />
            <em>Meaningful</em>
            <br />
            experiences.
          </h1>

          <p className="hero-lede" data-reveal style={{ "--delay": "120ms" }}>
            I&apos;m <strong>Susil Chand</strong> — a Frontend Developer and
            aspiring Full Stack Developer who enjoys building modern, responsive
            and user-friendly web applications.
          </p>

          <div className="hero-actions" data-reveal style={{ "--delay": "180ms" }}>
            <a className="btn btn-primary" href="#work">
              Explore my work
              <ArrowRight />
            </a>
            <a className="btn btn-ghost" href="#about">
              A little about me
              <ArrowUpRight />
            </a>
          </div>

          <div
            className="hero-cv-actions"
            data-reveal
            style={{ "--delay": "210ms" }}
          >
            <a
              className="hero-cv-link"
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              View CV
              <ArrowUpRight />
            </a>
            <a
              className="hero-cv-link"
              href={profile.cvUrl}
              download="Susil-Chand-Junior-Developer-CV.pdf"
            >
              Download PDF
              <Download />
            </a>
          </div>

          <div className="hero-socials" data-reveal style={{ "--delay": "240ms" }}>
            <span className="social-label">Find me</span>
            {profile.socials.map((social) => (
              <a
                key={social.label}
                className="social-chip"
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <BrandIcon
                  name={social.icon}
                  className="social-brand-icon"
                />
                {social.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>

        <div
          className="hero-art"
          data-reveal
          style={{ "--delay": "160ms" }}
        >
          <div className="art-stage">
            <span className="ring ring-a" />
            <span className="ring ring-b" />
            <span className="ring ring-c" />
            <span className="orbit-dot dot-a" />
            <span className="orbit-dot dot-b" />

            <div className="id-card">
              <div className="id-card-top">
                <span>Portfolio</span>
                <span>2026</span>
              </div>
              <div className="id-photo-frame">
                <Image
                  src="/myphoto.png"
                  alt="Portrait of Susil Chand"
                  fill
                  sizes="(max-width: 760px) 45vw, 260px"
                  className="id-photo"
                />
              </div>
              <div className="id-card-meta">
                <span className="id-label">Frontend Developer</span>
                <strong>Susil Chand</strong>
              </div>
            </div>

            <span className="art-chip chip-a">
              <span className="chip-dot" />
              Open to work
            </span>
            <span className="art-chip chip-b">
              <span className="chip-mark">✳</span>
              Design + code
            </span>

            <p className="art-caption">Based in Myanmar — working everywhere</p>
          </div>
        </div>
      </div>

      <div className="shell hero-foot">
        <div className="hero-stats">
          {stats.slice(0, 3).map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <strong>
                {stat.value}
                <span>{stat.suffix}</span>
              </strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <a className="scroll-cue" href="#about">
          <span className="scroll-line" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
