import { processSteps } from "@/lib/data";

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span>05</span>
              The journey so far
            </p>
            <h2 className="section-title">
              Making things
              <br />
              <em>happen.</em>
            </h2>
          </div>
          <p className="section-note">
            Every project is a chance to learn, collaborate and make the next
            one a little better.
          </p>
        </div>

        <div className="experience-grid">
          <article className="exp-card" data-reveal>
            <div className="exp-top">
              <span className="tag-accent">Currently</span>
              <span className="exp-period">Oct 05, 2026 — 3-month internship</span>
            </div>

            <div className="exp-role">
              <span className="exp-mark" aria-hidden="true">
                ✳
              </span>
              <div>
                <h3>Frontend Developer Intern</h3>
                <p>Origin Business Solutions (OBS Myanmar)</p>
              </div>
            </div>

            <p className="exp-copy">
              Developing responsive React and TypeScript interfaces with
              Tailwind CSS and shadcn/ui. Contributing to reusable components,
              CMS functionality, API integration, form validation and shared
              application state on a collaborative project.
            </p>

            <div className="exp-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>CMS</span>
              <span>REST APIs</span>
              <span>React Query</span>
            </div>

            <div className="exp-foot">
              <span>Internship in progress</span>
              <span className="exp-location">
                <i aria-hidden="true" />
                Myanmar
              </span>
            </div>
          </article>

          <div className="process" data-reveal>
            <p className="process-label">How I work</p>
            {processSteps.map((step) => (
              <div className="process-step" key={step.index}>
                <span>{step.index}</span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
