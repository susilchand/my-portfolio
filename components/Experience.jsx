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
              <span className="exp-period">2026 — Present</span>
            </div>

            <div className="exp-role">
              <span className="exp-mark" aria-hidden="true">
                ✳
              </span>
              <div>
                <h3>Freelance Developer</h3>
                <p>Independent practice</p>
              </div>
            </div>

            <p className="exp-copy">
              Building thoughtful, custom websites and digital experiences for
              small businesses and clients.
            </p>

            <div className="exp-tags">
              <span>Web design</span>
              <span>Full stack development</span>
              <span>Client work</span>
            </div>

            <div className="exp-foot">
              <span>Independent practice</span>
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
