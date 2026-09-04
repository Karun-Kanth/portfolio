import { useEffect, useRef } from 'react'

/** Interactive mesh that reacts to pointer — subtle topology for atmosphere */
export default function MeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0.7, y: 0.4 })
  const target = useRef({ x: 0.7, y: 0.4 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0

    const cols = 18
    const rows = 12

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX / window.innerWidth
      target.current.y = e.clientY / window.innerHeight
    }

    const draw = () => {
      mouse.current.x += (target.current.x - mouse.current.x) * 0.06
      mouse.current.y += (target.current.y - mouse.current.y) * 0.06

      ctx.clearRect(0, 0, w, h)

      const points: { x: number; y: number }[][] = []
      const t = performance.now() * 0.00035

      for (let r = 0; r <= rows; r++) {
        points[r] = []
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols
          const ny = r / rows
          const dx = nx - mouse.current.x
          const dy = ny - mouse.current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const lift = Math.max(0, 1 - dist * 2.2) * 28
          const wave = Math.sin(nx * 4 + t) * 6 + Math.cos(ny * 3 - t * 1.2) * 5
          points[r][c] = {
            x: nx * w + dx * lift * 0.35,
            y: ny * h + wave - lift,
          }
        }
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c]
          const right = points[r][c + 1]
          const down = points[r + 1][c]
          const alpha = 0.04 + (c / cols) * 0.06

          ctx.strokeStyle = `rgba(126, 184, 208, ${alpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(right.x, right.y)
          ctx.stroke()

          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(down.x, down.y)
          ctx.stroke()
        }
      }

      // accent nodes near cursor
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols
          const ny = r / rows
          const dx = nx - mouse.current.x
          const dy = ny - mouse.current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 0.18) {
            const p = points[r][c]
            const a = (1 - dist / 0.18) * 0.55
            ctx.fillStyle = `rgba(46, 196, 182, ${a})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="mesh-canvas" aria-hidden />
}
