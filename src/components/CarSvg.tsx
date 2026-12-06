import type { Tip } from '../types'

/** Referans otogaleri.html içindeki BODY path'leri — yeniden çizilmedi. */
const BODY: Record<Tip, [string, string, number]> = {
  sedan: [
    'M18 94L26 78Q36 70 66 66L100 42Q108 36 120 36L184 36Q196 36 206 44L232 66Q264 70 278 80L284 94Q286 102 278 102L22 102Q14 102 18 94Z',
    'M112 46L180 46L206 66L98 66Z',
    21,
  ],
  hb: [
    'M18 94L24 78Q34 70 62 66L92 40Q100 34 112 34L196 34Q210 34 218 44L244 70Q268 72 280 82L284 94Q286 102 278 102L22 102Q14 102 18 94Z',
    'M104 44L192 44L214 68L90 68Z',
    20,
  ],
  suv: [
    'M16 92L20 70Q26 62 50 60L82 30Q90 24 104 24L200 24Q214 24 222 32L250 58Q278 60 284 72L286 92Q288 102 278 102L22 102Q12 102 16 92Z',
    'M96 34L198 34L226 58L84 58Z',
    23,
  ],
}

interface CarSvgProps {
  tip: Tip
  renk: string
  label: string
  spinning?: boolean
  className?: string
}

export function CarSvg({ tip, renk, label, spinning = false, className }: CarSvgProps) {
  const [body, windowPath, r] = BODY[tip]

  const wheel = (x: number) => (
    <g key={x}>
      <circle cx={x} cy={102} r={r + 4} fill="#0E1B2C" />
      <circle
        cx={x}
        cy={102}
        r={r}
        fill="#1B2430"
        stroke="#3A4656"
        strokeWidth={3}
      />
      <g className={spinning ? 'wh' : undefined}>
        <circle cx={x} cy={102} r={9} fill="#C9D1DB" />
        <path
          d={`M${x} ${102 - r + 4}V${102 + r - 4}M${x - r + 4} 102H${x + r - 4}`}
          stroke="#8B97A6"
          strokeWidth={3}
        />
      </g>
    </g>
  )

  return (
    <svg
      viewBox="0 0 300 130"
      role="img"
      aria-label={label}
      width="100%"
      className={className}
    >
      <ellipse cx={150} cy={124} rx={125} ry={6} fill="#000" opacity={0.18} />
      <path
        d={body}
        fill={renk}
        stroke="#0E1B2C"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d={windowPath}
        fill="#BFD9F2"
        stroke="#0E1B2C"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d="M60 80Q150 70 262 82"
        stroke="#fff"
        strokeWidth={3}
        opacity={0.3}
        fill="none"
      />
      <rect x={268} y={82} width={14} height={6} rx={2} fill="#FFE08A" />
      <rect x={18} y={84} width={8} height={6} rx={2} fill="#E5383B" />
      {wheel(78)}
      {wheel(226)}
    </svg>
  )
}
