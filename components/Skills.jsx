import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span>03</span>
              Tools of the trade
            </p>
            <h2 className="section-title">
              My kind of <em>toolbox.</em>
            </h2>
          </div>
          <p className="section-note">
            Technologies grouped by practical experience. I continue to learn
            and strengthen every area while avoiding unsupported skill claims.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <article
              className="skill-group"
              key={group.name}
              data-reveal
              style={{ "--delay": `${groupIndex * 70}ms` }}
            >
              <div className="skill-group-head">
                <div>
                  <h3>{group.name}</h3>
                  <p>{group.note}</p>
                </div>
                <span className="skill-count">
                  {String(group.skills.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="skill-list">
                {group.skills.map((skill, index) => (
                  <li key={skill}>
                    <span>{skill}</span>
                    <span className="skill-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
