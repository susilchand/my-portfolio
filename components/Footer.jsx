import { ArrowUp } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand brand--footer" href="#home" aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true">
            SC
          </span>
          <span className="brand-text">
            <span className="brand-name">Susil Chand</span>
            <span className="brand-role">Full Stack Developer</span>
          </span>
        </a>

        <p className="footer-note">Designed with intent. Built with care.</p>

        <div className="footer-meta">
          <span>© {year} Susil Chand</span>
          <a href="#home">
            Back to top
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
