import { useEffect, useRef } from 'react'

export default function FloatingLanterns({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let lastFrameTime = 0
    const fontSize = 14
    const frameInterval = 1000 / 30
    let cols = 0
    let rows = 0
    let grid = []
    let drops = []

    const init = () => {
      const parent = canvas.parentElement
      const width = parent ? parent.clientWidth : window.innerWidth
      const height = parent ? parent.clientHeight : window.innerHeight

      canvas.width = width
      canvas.height = height

      cols = Math.ceil(width / fontSize)
      rows = Math.ceil(height / fontSize)

      // Base static/flickering binary grid
      grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({
          val: Math.random() > 0.5 ? '1' : '0',
          alpha: Math.random() * 0.14 + 0.03,
        }))
      )

      // Falling bright binary trails
      drops = Array.from({ length: cols }, () => ({
        y: Math.random() * -rows,
        speed: 0.15 + Math.random() * 0.35,
        active: Math.random() < 0.12,
      }))
    }

    const draw = (timestamp) => {
      animationFrameId = requestAnimationFrame(draw)
      if (timestamp - lastFrameTime < frameInterval) return
      lastFrameTime = timestamp
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ctx.font = `600 ${fontSize}px "JetBrains Mono", "Courier New", monospace`

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const cell = grid[y][x]
          if (Math.random() < 0.006) {
            cell.val = cell.val === '1' ? '0' : '1'
            cell.alpha = Math.random() * 0.32 + 0.05
          }
          ctx.fillStyle = `rgba(148, 255, 132, ${cell.alpha})`
          ctx.fillText(cell.val, x * fontSize, (y + 1) * fontSize)
        }
      }

      for (let x = 0; x < cols; x++) {
        const drop = drops[x]
        if (!drop.active) continue

        const headY = Math.floor(drop.y)
        for (let t = 0; t < 12; t++) {
          const ty = headY - t
          if (ty >= 0 && ty < rows) {
            const trailAlpha = (1 - t / 12) * (t === 0 ? 0.85 : 0.35)
            const digit = Math.random() > 0.5 ? '1' : '0'
            ctx.fillStyle =
              t === 0
                ? `rgba(215, 255, 208, ${trailAlpha})`
                : `rgba(105, 235, 95, ${trailAlpha})`
            ctx.fillText(digit, x * fontSize, (ty + 1) * fontSize)
          }
        }

        drop.y += drop.speed
        if (drop.y - 12 > rows) {
          drop.y = Math.random() * -20
          drop.active = Math.random() < 0.15
        }
      }
    }

    init()
    animationFrameId = requestAnimationFrame(draw)

    const handleResize = () => init()
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(16, 17, 26, 0.12) 0%, rgba(16, 17, 26, 0.36) 100%)',
        }}
      />
    </div>
  )
}