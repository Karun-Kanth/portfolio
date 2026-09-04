import { useEffect, useState } from 'react'

const lines = [
  { text: '> initializing control plane…', delay: 0 },
  { text: '> loading profile: lanka.karun.kanth', delay: 280 },
  { text: '> verifying platforms: azure · aws · k8s', delay: 560 },
  { text: '> status: READY', delay: 900, ok: true },
]

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true)
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    const timers = lines.map((line, i) =>
      setTimeout(() => setVisibleCount(i + 1), line.delay),
    )
    const finish = setTimeout(() => {
      setShow(false)
      setTimeout(onDone, 650)
    }, 2100)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(finish)
    }
  }, [onDone])

  return (
    <div className={`boot ${show ? '' : 'done'}`} aria-hidden={!show}>
      <div className="boot-inner">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div
            key={i}
            className={`boot-line ${line.ok ? 'ok' : ''}`}
            style={{ animationDelay: '0ms' }}
          >
            {line.text}
          </div>
        ))}
        <div className="boot-bar">
          <span />
        </div>
      </div>
    </div>
  )
}
