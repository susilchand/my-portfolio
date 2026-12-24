import { profile } from "@/lib/data";
import { ArrowRight, ArrowUpRight, BrandIcon } from "./Icons";
import LocalTime from "./LocalTime";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell">
        <div className="contact-panel" data-reveal>
          <div className="contact-main">
            <p className="eyebrow">
              <span>06</span>
              Have a good one in mind?
            </p>
            <h2 className="contact-title">
              Let&apos;s make
              <br />
              <em>it happen.</em>
            </h2>
            <p className="contact-copy">
              I&apos;m open to new opportunities, collaborations and interesting
              conversations. If you have an idea, I&apos;d love to hear about it.
            </p>
            <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
              Say hello
              <ArrowRight />
            </a>
          </div>

          <aside className="contact-side" aria-label="Contact details">
            <div className="contact-row">
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight />
              </a>
            </div>
            <div className="contact-row">
              <span>Location</span>
              <p>{profile.location}</p>
            </div>
            <div className="contact-row">
              <span>Local time</span>
              <LocalTime />
            </div>
            <div className="contact-row">
              <span>Availability</span>
              <p className="status-inline">
                <i aria-hidden="true" />
                {profile.availability}
              </p>
            </div>
            <div className="contact-socials">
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
          </aside>
        </div>
      </div>
    </section>
  );
}
