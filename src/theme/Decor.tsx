import { useEffect, useRef } from 'react'

const BULBS = ['#e4553f', '#e3b04b', '#5fae77', '#7fb4d8']

export function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <svg key={i} viewBox="0 0 72 40" width="72" height="40">
          <path d="M0 3Q36 27 72 3" fill="none" stroke="#6d8578" strokeWidth="2" />
          <g transform={`translate(36 15) rotate(${i % 2 ? 9 : -9})`}>
            <rect x="-4" y="-1" width="8" height="7" fill="#6d8578" />
            <path className="bulb" d="M0 5C9 10 7 21 0 24C-7 21-9 10 0 5Z" fill={BULBS[i % BULBS.length]} />
          </g>
        </svg>
      ))}
    </div>
  )
}

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let flakes: { x: number; y: number; r: number; speed: number; phase: number }[] = []

    const resize = () => {
      const ratio = devicePixelRatio || 1
      canvas.width = innerWidth * ratio
      canvas.height = innerHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      flakes = Array.from({ length: Math.min(110, Math.round(innerWidth / 9)) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 0.8 + Math.random() * 2.4,
        speed: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      }))
      draw(0)
    }
    const draw = (time: number) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (const f of flakes) {
        ctx.globalAlpha = 0.25 + f.r / 5
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(f.x + Math.sin(time / 1400 + f.phase) * 10, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const tick = (time: number) => {
      for (const f of flakes) {
        f.y += f.speed * (0.5 + f.r / 3)
        if (f.y > innerHeight + 4) {
          f.y = -4
          f.x = Math.random() * innerWidth
        }
      }
      draw(time)
      frame = requestAnimationFrame(tick)
    }

    resize()
    addEventListener('resize', resize)
    if (!still) frame = requestAnimationFrame(tick)
    return () => {
      removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} className="snow" aria-hidden="true" />
}

const Pine = ({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} fill={fill}
    d="M0-80 16-52H8L26-24H15L34 4H5v12H-5V4h-29l19-28h-11L-8-52h-8Z" />
)

// Sayfanın dibindeki karlı orman; geniş ekranda ortadan kırpılır.
export function Scene() {
  return (
    <svg className="scene" viewBox="-400 -10 1600 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M-400 74Q-270 50-130 76T140 76Q200 66 270 78T540 70T800 74T1060 70T1200 76V130H-400Z" fill="#7f9c8f" />
      <Pine x={-250} y={94} s={0.8} fill="#23523d" />
      <Pine x={-40} y={98} s={0.55} fill="#1c4533" />
      <Pine x={850} y={96} s={0.6} fill="#1c4533" />
      <Pine x={1040} y={92} s={0.85} fill="#23523d" />
      <Pine x={150} y={92} s={0.7} fill="#23523d" />
      <Pine x={235} y={96} s={0.5} fill="#1c4533" />
      <Pine x={575} y={90} s={0.65} fill="#1c4533" />
      <Pine x={650} y={94} s={0.85} fill="#23523d" />
      <Pine x={400} y={100} s={1.15} fill="#2f6b49" />
      <path d="m400-4 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1Z" fill="#e3b04b" transform="translate(0 4)" />
      <g fill="#e4553f">
        <circle cx="390" cy="46" r="4.5" />
        <circle cx="416" cy="68" r="4.5" />
        <circle cx="381" cy="91" r="4.5" />
      </g>
      <g fill="#e3b04b">
        <circle cx="409" cy="39" r="3.5" />
        <circle cx="388" cy="70" r="3.5" />
        <circle cx="418" cy="94" r="3.5" />
      </g>
      <g>
        <path fill="#b92d1c" d="M430 94h30v24h-30z" />
        <path fill="#e3b04b" d="M442 94h6v24h-6zM445 94c-9-12-17 0 0 0 17 0 9-12 0 0Z" />
        <path fill="#e3b04b" d="M348 100h24v18h-24z" />
        <path fill="#b92d1c" d="M357 100h6v18h-6z" />
      </g>
      <path d="M-400 108Q-200 118 0 112Q180 96 360 116T800 106T1200 110V130H-400Z" fill="#f3eddc" />
    </svg>
  )
}
