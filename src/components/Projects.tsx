import { useState } from 'react'
import { projects } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <p className="section-label">Innovation & builds</p>
          <h2 className="section-title">Independent projects & learnings</h2>
          <p className="section-lede">
            Platform, GenAI, and internal product builds — expand cards for contributions and
            takeaways. Deep dive lives in AI Lab.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p, i) => {
            const open = openId === p.id
            return (
              <Reveal key={p.id}>
                <button
                  type="button"
                  className={`project-card ${open ? 'open' : ''}`}
                  onClick={() => setOpenId(open ? null : p.id)}
                  aria-expanded={open}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="project-meta">
                    <span className={`project-status ${p.status}`}>{p.status}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <div className="project-stack">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {open && (
                    <div className="project-learnings">
                      <h4>Contributions & learnings</h4>
                      <ul>
                        {p.learnings.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="project-expand">
                    {open ? 'collapse ↑' : 'expand learnings ↓'}
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
