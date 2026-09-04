import { useState } from 'react'
import { experiences } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Pipeline() {
  const [active, setActive] = useState(0)
  const exp = experiences[active]

  return (
    <section className="section" id="pipeline">
      <div className="container">
        <Reveal>
          <p className="section-label">Career pipeline</p>
          <h2 className="section-title">Stages of the journey</h2>
          <p className="section-lede">
            Click a pipeline stage — from first role to Tech Lead — to inspect delivery,
            platforms, and ownership.
          </p>
        </Reveal>

        <Reveal>
          <div className="pipeline">
            <div className="pipeline-track" role="tablist" aria-label="Career stages">
              {[...experiences].reverse().map((e, revIdx) => {
                const idx = experiences.length - 1 - revIdx
                return (
                  <button
                    key={e.id}
                    type="button"
                    role="tab"
                    aria-selected={active === idx}
                    className={`pipeline-stage ${active === idx ? 'active' : ''}`}
                    onClick={() => setActive(idx)}
                  >
                    <div className="stage-id">{e.stage}</div>
                    <div className="stage-company">{e.company.split(' ')[0]}</div>
                    <div className="stage-period">{e.period}</div>
                  </button>
                )
              })}
            </div>

            <div className="exp-detail" key={exp.id} role="tabpanel">
              <p className="section-label" style={{ marginBottom: '0.5rem' }}>
                {exp.period}
              </p>
              <h3 className="section-title" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
                {exp.company}
              </h3>
              <div className="exp-roles">
                {exp.roles.map((r) => (
                  <div className="exp-role" key={r.period + r.title}>
                    <div className="period">{r.period}</div>
                    <div>
                      <div className="title">{r.title}</div>
                      {r.client && <div className="client">Client: {r.client}</div>}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="exp-highlights">
                {exp.highlights.map((h) => (
                  <li key={h.slice(0, 48)}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
