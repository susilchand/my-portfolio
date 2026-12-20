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
              I&apos;m a Computer Science student building practical
              frontend and full stack experience.
            </p>
            <p>
              I&apos;m currently working as a Frontend Developer Intern at
              Origin Business Solutions (OBS Myanmar), where I use React,
              TypeScript, Tailwind CSS and shadcn/ui to build reusable,
              responsive interfaces.
            </p>
            <p>
              My work includes CMS functionality, API integration, form
              handling and React Query server-state management. I enjoy
              collaborating with developers and learning how frontend work
              connects with the wider application.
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
