import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { terminalCommands } from '../data/resume'
import { Reveal, scrollToId } from '../hooks/useReveal'

type Line = { type: 'cmd' | 'out'; text: string; ok?: boolean }

const WELCOME: Line[] = [
  { type: 'out', text: 'Control plane CLI v1.0 - type help to explore this portfolio.' },
  { type: 'out', text: 'Tip: try whoami, skills, experience, projects, or deploy.' },
]

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    setHistory((h) => [...h, cmd])
    setHistIdx(-1)

    const next: Line[] = [...lines, { type: 'cmd', text: cmd }]

    if (cmd === 'clear') {
      setLines([])
      setInput('')
      return
    }

    const entry = terminalCommands[cmd]
    if (!entry) {
      next.push({
        type: 'out',
        text: `command not found: ${cmd} — type help`,
      })
      setLines(next)
      setInput('')
      return
    }

    entry.output.forEach((o) => {
      next.push({
        type: 'out',
        text: o,
        ok: o.startsWith('[✓]'),
      })
    })
    setLines(next)
    setInput('')

    if (entry.action) {
      setTimeout(() => scrollToId(entry.action!), 350)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(input)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const next = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx < 0) return
      const next = histIdx + 1
      if (next >= history.length) {
        setHistIdx(-1)
        setInput('')
      } else {
        setHistIdx(next)
        setInput(history[next])
      }
    }
  }

  const hints = ['help', 'whoami', 'skills', 'ai', 'media', 'experience', 'deploy']

  return (
    <section className="section terminal-section" id="cli">
      <div className="container">
        <Reveal>
          <p className="section-label">Interactive CLI</p>
          <h2 className="section-title">Talk to the control plane</h2>
          <p className="section-lede">
            Navigate this portfolio the way platforms are operated — type a command or tap a
            hint.
          </p>
        </Reveal>
        <Reveal>
          <div
            className="terminal"
            onClick={() => inputRef.current?.focus()}
            role="region"
            aria-label="Portfolio terminal"
          >
            <div className="terminal-bar">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-title">karun@control-plane:~</span>
            </div>
            <div className="terminal-body" ref={bodyRef}>
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`terminal-line ${line.type === 'cmd' ? 'cmd' : ''}`}
                >
                  {line.type === 'cmd' && <span className="prompt">$</span>}
                  <span className={line.ok ? 'out-ok' : undefined}>{line.text}</span>
                </div>
              ))}
              <form className="terminal-input-row" onSubmit={onSubmit}>
                <span className="prompt">$</span>
                <input
                  ref={inputRef}
                  className="terminal-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  aria-label="Terminal command"
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>
            <div className="terminal-hints">
              {hints.map((h) => (
                <button key={h} type="button" onClick={() => run(h)}>
                  {h}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
