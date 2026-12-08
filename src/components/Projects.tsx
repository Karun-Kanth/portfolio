import { useState } from 'react'
import { liveProducts, projects } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <p className="section-label">Products & builds</p>
          <h2 className="section-title">Live products & independent work</h2>
          <p className="section-lede">
            Shipped products with public links — plus platform, GenAI, and internal builds.
            Expand cards for contributions and takeaways.
          </p>
        </Reveal>

        <Reveal>
          <div className="live-products">
            {liveProducts.map((product) => (
              <article key={product.id} className="live-product">
                <div className="live-product-top">
                  <span className="project-status live">live</span>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="live-product-link"
                  >
                    {product.url.replace(/^https?:\/\//, '')} ↗
                  </a>
                </div>
                <h3>{product.name}</h3>
                <p className="live-product-tagline">{product.tagline}</p>
                <p>{product.summary}</p>
                <div className="project-stack">
                  {product.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost live-product-cta"
                >
                  Visit {product.name}
                </a>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="section-label" style={{ marginTop: '3rem' }}>
            Innovation backlog
          </p>
          <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
            Accelerators & experiments
          </h3>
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
