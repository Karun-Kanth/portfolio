import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { mediaUrl, profile, terminalCommands } from '../data/resume'
import { scrollToId } from '../hooks/useReveal'

type Line = { type: 'cmd' | 'out' | 'bot'; text: string; ok?: boolean }

const WELCOME: Line[] = [
  {
    type: 'bot',
    text: 'Hi — I’m your portfolio guide. Ask where to go, or tap a shortcut below.',
  },
  {
    type: 'bot',
    text: 'Try: projects · skills · experience · build · contact · help',
  },
]

const HINTS = [
  'help',
  'projects',
  'skills',
  'experience',
  'ai',
  'build',
  'contact',
]

export default function Terminal() {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<Line[]>(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [pulse, setPulse] = useState(true)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 8000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines, open])

  useEffect(() => {
    if (open) {
      setPulse(false)
      setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [open])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    setHistory((h) => [...h, cmd])
    setHistIdx(-1)

    const next: Line[] = [...lines, { type: 'cmd', text: cmd }]

    if (cmd === 'clear') {
      setLines(WELCOME)
      setInput('')
      return
    }

    if (cmd === 'close' || cmd === 'exit') {
      next.push({ type: 'bot', text: 'Closing guide. Tap the bot anytime.' })
      setLines(next)
      setInput('')
      setTimeout(() => setOpen(false), 400)
      return
    }

    const entry = terminalCommands[cmd]
    if (!entry) {
      next.push({
        type: 'bot',
        text: `I don’t know “${cmd}”. Type help or tap a shortcut.`,
      })
      setLines(next)
      setInput('')
      return
    }

    entry.output.forEach((o) => {
      next.push({
        type: 'bot',
        text: o,
        ok: o.startsWith('[✓]'),
      })
    })
    setLines(next)
    setInput('')

    if (entry.action) {
      setTimeout(() => {
        scrollToId(entry.action!)
        if (window.matchMedia('(max-width: 720px)').matches) {
          setOpen(false)
        }
      }, 280)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(input)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false)
      return
    }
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

  return (
    <div className={`nav-bot ${open ? 'open' : ''}`}>
      {open && (
        <div
          className="nav-bot-panel"
          role="dialog"
          aria-label="Portfolio navigation bot"
        >
          <div className="nav-bot-header">
            <div className="nav-bot-identity">
              <img
                src={mediaUrl(profile.photo)}
                alt=""
                className="nav-bot-avatar"
                width={36}
                height={36}
              />
              <div>
                <strong>Guide bot</strong>
                <span>Navigate this portfolio</span>
              </div>
            </div>
            <button
              type="button"
              className="nav-bot-close"
              aria-label="Close guide"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="nav-bot-body" ref={bodyRef}>
            {lines.map((line, i) => (
              <div
                key={i}
                className={`nav-bot-line ${line.type}${line.ok ? ' ok' : ''}`}
              >
                {line.type === 'cmd' && <span className="prompt">you</span>}
                {line.type !== 'cmd' && <span className="prompt">bot</span>}
                <span>{line.text}</span>
              </div>
            ))}
          </div>

          <div className="nav-bot-hints">
            {HINTS.map((h) => (
              <button key={h} type="button" onClick={() => run(h)}>
                {h}
              </button>
            ))}
          </div>

          <form className="nav-bot-input-row" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              className="nav-bot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Ask the guide bot"
              placeholder="Type a command… e.g. projects"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="nav-bot-send" aria-label="Send">
              →
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`nav-bot-launcher ${pulse ? 'pulse' : ''}`}
        aria-expanded={open}
        aria-label={open ? 'Close portfolio guide' : 'Open portfolio guide'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <span className="nav-bot-launcher-x">×</span>
        ) : (
          <>
            <img
              src={mediaUrl(profile.photo)}
              alt=""
              className="nav-bot-launcher-img"
              width={52}
              height={52}
            />
            <span className="nav-bot-launcher-label">Ask</span>
          </>
        )}
      </button>
    </div>
  )
}
