"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/data";
import { ArrowRight, ArrowUpRight, BrandIcon } from "./Icons";

export default function SiteHeader() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 10);
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${
        menuOpen ? " is-open" : ""
      }`}
    >
      <div className="shell nav">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Susil Chand — home">
          <span className="brand-mark" aria-hidden="true">
            SC
          </span>
          <span className="brand-text">
            <span className="brand-name">Susil Chand</span>
            <span className="brand-role">Frontend Developer</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`nav-link${active === item.id ? " is-active" : ""}`}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              <span className="nav-num">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="nav-cv"
            href={profile.cvUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View CV PDF in a new tab"
          >
            <span className="nav-cv-label">View CV</span>
            <span className="nav-cv-short" aria-hidden="true">
              CV
            </span>
            <ArrowUpRight />
          </a>
          <a className="nav-cta" href="#contact" aria-label="Let&apos;s talk">
            <span className="nav-cta-label">Let&apos;s talk</span>
            <ArrowRight />
          </a>
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <div className="shell mobile-nav-inner">
          <p className="mobile-nav-label">Navigate</p>
          <nav className="mobile-links" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "is-active" : ""}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span>{item.index}</span>
                {item.label}
                <ArrowUpRight />
              </a>
            ))}
          </nav>
          <div className="mobile-nav-foot">
            <a
              className="mobile-email"
              href={`mailto:${profile.email}`}
              tabIndex={menuOpen ? 0 : -1}
            >
              {profile.email}
            </a>
            <div className="mobile-socials">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                  tabIndex={menuOpen ? 0 : -1}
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
        </div>
      </div>
    </header>
  );
}
