import { useState } from 'react'
import { competencies, skillGroups } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Skills() {
  const [active, setActive] = useState(0)
  const group = skillGroups[active]

  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <p className="section-label">Architecture topology</p>
          <h2 className="section-title">Tools that power the platform</h2>
          <p className="section-lede">
            Select a domain node — languages, APIs, React/Node, Postman, Swagger, DBeaver,
            New Relic, BigPanda, Grafana, and the full platform stack.
          </p>
        </Reveal>

        <Reveal>
          <div className="skills-layout">
            <div className="skill-nav" role="tablist" aria-label="Skill domains">
              {skillGroups.map((g, i) => (
                <button
                  key={g.area}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={active === i ? 'active' : ''}
                  onClick={() => setActive(i)}
                >
                  {g.area}
                </button>
              ))}
            </div>
            <div className="skill-panel" key={group.area} role="tabpanel">
              <h3>{group.area}</h3>
              <div className="tool-cloud">
                {group.tools.map((t, i) => (
                  <span
                    key={t}
                    className="tool-chip"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="competency-row">
                {competencies.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
