import { principles } from "@/lib/data";
import { ArrowUpRight } from "./Icons";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span>02</span>
              The person behind the pixels
            </p>
            <h2 className="section-title">
              Curiosity is where
              <br />
              <em>good work begins.</em>
            </h2>
          </div>
          <p className="section-note">
            A little context on how I think, what I value, and why I build the
            things I build.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <p className="about-lead">
              I&apos;m a full stack developer who enjoys turning complex problems
              into clear, approachable digital products.
            </p>
            <p>
              My journey started with a simple curiosity about how the web
              works. Since then, I&apos;ve explored everything from responsive
              interfaces to data-rich applications, always looking for the right
              balance between thoughtful design and dependable code.
            </p>
            <p>
              I care about the details people feel, even when they don&apos;t
              notice them — and I&apos;m always excited to learn something new
              along the way.
            </p>
            <a className="text-link" href="#contact">
              Get to know me
              <ArrowUpRight />
            </a>
          </div>

          <div className="about-side">
            <div className="principles">
              {principles.map((principle, index) => (
                <article
                  className="principle"
                  key={principle.index}
                  data-reveal
                  style={{ "--delay": `${index * 80}ms` }}
                >
                  <span className="principle-index">{principle.index}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </article>
              ))}
            </div>

            <blockquote className="about-quote" data-reveal>
              <span aria-hidden="true">✳</span>
              <p>
                Good work is a mix of empathy, curiosity and a lot of iteration.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
