import { useState, type FormEvent } from 'react'
import { profile } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function BuildTogether() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [idea, setIdea] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Build together — idea from ${name || 'a visitor'}`)
    const body = encodeURIComponent(
      [
        `Name: ${name || '—'}`,
        `Email: ${email || '—'}`,
        '',
        'Idea / what we could build:',
        idea || '—',
      ].join('\n'),
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section" id="build">
      <div className="container">
        <Reveal>
          <p className="section-label">Collaborate</p>
          <h2 className="section-title">Share your idea — let&apos;s build it together</h2>
          <p className="section-lede">
            Have a product, platform, or automation spark? Write to me with the idea. I love
            turning real problems into shipped cloud, DevOps, and AI-assisted products.
          </p>
        </Reveal>

        <Reveal>
          <div className="build-panel">
            <form className="build-form" onSubmit={onSubmit}>
              <label className="build-field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="How should I address you?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="build-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label className="build-field build-field-full">
                <span>Your idea</span>
                <textarea
                  name="idea"
                  rows={5}
                  placeholder="What should we build? Problem, audience, and any stack preferences…"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  required
                />
              </label>
              <div className="build-actions">
                <button type="submit" className="btn btn-primary">
                  Send idea
                </button>
                <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                  Or email me directly
                </a>
              </div>
            </form>
            <aside className="build-aside">
              <p className="build-aside-label">Good fits</p>
              <ul>
                <li>Cloud & platform MVPs</li>
                <li>DevOps / CI-CD accelerators</li>
                <li>AI-assisted internal tools</li>
                <li>Local-business & consumer PWAs</li>
              </ul>
              <p className="build-aside-note">
                Opens your mail app with the idea filled in — no spam forms, just a direct line
                to {profile.email}.
              </p>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
