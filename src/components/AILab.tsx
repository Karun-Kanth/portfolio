import { useEffect, useState } from 'react'
import {
  aiCodingTools,
  aiLanguages,
  aiLearningScores,
  aiLeveragedStack,
  aiProjects,
} from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function AILab() {
  const [active, setActive] = useState(0)
  const [animated, setAnimated] = useState(false)
  const project = aiProjects[active]

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="section" id="ai">
      <div className="container">
        <Reveal>
          <p className="section-label">AI engineering lab</p>
          <h2 className="section-title">Proactive AI · accelerators · learning score</h2>
          <p className="section-lede">
            Hands-on GenAI delivery — OpenAI-powered accelerators for Cognizant, internal talent
            platforms, and AI-assisted full-stack engineering with modern coding agents.
          </p>
        </Reveal>

        <div className="ai-layout">
          <Reveal>
            <div className="ai-projects">
              <p className="ai-subhead">Proactive projects</p>
              <div className="ai-project-nav" role="tablist" aria-label="AI projects">
                {aiProjects.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    className={active === i ? 'active' : ''}
                    onClick={() => setActive(i)}
                  >
                    <span className="ai-proj-name">{p.name}</span>
                    <span className="ai-proj-org">{p.org}</span>
                  </button>
                ))}
              </div>
              <article className="ai-project-detail" key={project.id} role="tabpanel">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="tool-cloud" style={{ marginTop: '1rem' }}>
                  {project.stack.map((s, i) => (
                    <span
                      key={s}
                      className="tool-chip"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <ul className="ai-outcomes">
                  {project.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </article>
            </div>
          </Reveal>

          <Reveal>
            <div className="ai-scores">
              <p className="ai-subhead">AI learning score</p>
              <ul className="score-list">
                {aiLearningScores.map((s) => (
                  <li key={s.topic}>
                    <div className="score-head">
                      <span>{s.topic}</span>
                      <span className="score-num">{s.score}</span>
                    </div>
                    <div className="score-bar" aria-hidden>
                      <span
                        style={{ width: animated ? `${s.score}%` : '0%' }}
                      />
                    </div>
                    <p className="score-note">{s.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="ai-meta-grid">
            <div className="ai-meta">
              <h4>Languages for AI & automation</h4>
              <div className="tool-cloud">
                {aiLanguages.map((l) => (
                  <span key={l} className="tool-chip">
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <div className="ai-meta">
              <h4>AI coding tools</h4>
              <div className="tool-cloud">
                {aiCodingTools.map((t) => (
                  <span key={t} className="tool-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="ai-meta">
              <h4>Shipping with AI leverage</h4>
              <p className="ai-meta-copy">
                Using AI agents to accelerate TypeScript, Vite, Next.js, React, and Node.js
                delivery — from prototype to production-shaped platforms.
              </p>
              <div className="tool-cloud">
                {aiLeveragedStack.map((t) => (
                  <span key={t} className="tool-chip accent">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
