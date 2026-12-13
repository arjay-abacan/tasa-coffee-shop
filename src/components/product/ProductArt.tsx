import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { ProductArt as ProductArtData, ProductArtKind } from '@/types/product'

interface ProductArtProps {
  art: ProductArtData
  /** Accessible name. Leave it out when the image is decorative, such as next to the product name. */
  title?: string
  className?: string
}

interface ShapeProps {
  primary: string
  accent: string
  label?: string
}

const CREAM = '#FBF7F0'
const COFFEE = '#5B3A24'
const FONT = 'ui-sans-serif, system-ui, sans-serif'

function Shadow() {
  return <ellipse cx="100" cy="179" rx="58" ry="7" fill="#000" opacity="0.08" />
}

function Bag({ primary, accent, label }: ShapeProps) {
  return (
    <>
      <Shadow />
      <path d="M58 56 L142 56 L150 172 Q150 176 146 176 L54 176 Q50 176 50 172 Z" fill={primary} />
      <path d="M62 30 L138 30 L142 56 L58 56 Z" fill={primary} />
      <path d="M62 30 L138 30 L142 56 L58 56 Z" fill="#000" opacity="0.18" />
      <rect x="70" y="38" width="60" height="5" rx="2.5" fill={accent} />
      <rect x="64" y="80" width="72" height="72" rx="6" fill={CREAM} />
      <g transform="rotate(-25 100 100)">
        <ellipse cx="100" cy="100" rx="8" ry="11" fill={primary} />
        <path
          d="M100 90 Q95 100 100 110"
          stroke={CREAM}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <text
        x="100"
        y="131"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1"
        fill={primary}
        fontFamily={FONT}
      >
        {label}
      </text>
      <text x="100" y="144" textAnchor="middle" fontSize="7" fill="#7A6A5A" fontFamily={FONT}>
        250 g
      </text>
      <polygon points="50.8,160 149.2,160 149.6,166 50.4,166" fill={accent} />
    </>
  )
}

function Dripper({ primary, accent }: ShapeProps) {
  const server = 'M66 120 L134 120 L130 164 Q129 174 118 174 L82 174 Q71 174 70 164 Z'
  return (
    <>
      <Shadow />
      <path d={server} fill="#FFFFFF" opacity="0.7" />
      <path d="M71 146 L129 146 L128 164 Q127 171 118 171 L82 171 Q73 171 72 164 Z" fill={COFFEE} />
      <path d={server} fill="none" stroke={accent} strokeWidth="3" />
      <rect x="78" y="112" width="44" height="10" rx="3" fill={accent} />
      <path
        d="M150 70 Q172 74 164 94 Q160 104 132 98"
        fill="none"
        stroke={primary}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M50 66 L150 66 L120 114 L80 114 Z" fill={primary} />
      <rect x="46" y="60" width="108" height="10" rx="5" fill={primary} />
      <path
        d="M74 74 L88 106 M100 74 L100 106 M126 74 L112 106"
        stroke="#FFFFFF"
        strokeOpacity="0.3"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  )
}

function Kettle({ primary, accent }: ShapeProps) {
  return (
    <>
      <Shadow />
      <path
        d="M26 80 Q40 90 44 118 Q48 146 72 152"
        fill="none"
        stroke={primary}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M146 112 Q178 112 174 140 Q171 160 146 162"
        fill="none"
        stroke={accent}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M62 104 Q60 172 80 174 L128 174 Q148 172 146 104 Z" fill={primary} />
      <path d="M66 104 Q104 72 142 104 Z" fill={primary} />
      <path d="M66 104 Q104 72 142 104 Z" fill="#FFFFFF" opacity="0.12" />
      <rect x="58" y="100" width="92" height="8" rx="4" fill={accent} />
      <circle cx="104" cy="80" r="6" fill={accent} />
      <path
        d="M76 120 Q74 150 84 162"
        stroke="#FFFFFF"
        strokeOpacity="0.15"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
    </>
  )
}

function Grinder({ primary, accent }: ShapeProps) {
  return (
    <>
      <Shadow />
      <path
        d="M100 58 V44 H150"
        fill="none"
        stroke={primary}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="144" y="30" width="14" height="26" rx="7" fill={accent} />
      <rect x="76" y="66" width="48" height="102" rx="10" fill={primary} />
      <rect x="80" y="70" width="12" height="94" rx="6" fill="#FFFFFF" opacity="0.15" />
      <path
        d="M78 94 H122 M78 102 H122 M78 110 H122 M78 118 H122"
        stroke="#000"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <rect x="72" y="58" width="56" height="12" rx="4" fill={primary} />
      <rect x="72" y="58" width="56" height="12" rx="4" fill="#000" opacity="0.2" />
      <rect x="72" y="148" width="56" height="22" rx="6" fill={primary} />
      <rect x="72" y="148" width="56" height="22" rx="6" fill="#000" opacity="0.2" />
      <circle cx="100" cy="44" r="6" fill={primary} />
    </>
  )
}

function Press({ primary, accent }: ShapeProps) {
  return (
    <>
      <Shadow />
      <path
        d="M132 82 Q158 82 158 104 V130 Q158 152 132 152"
        fill="none"
        stroke={primary}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <rect x="96" y="30" width="8" height="36" rx="2" fill={primary} />
      <circle cx="100" cy="30" r="9" fill={accent} />
      <rect x="66" y="66" width="68" height="104" rx="8" fill="#FFFFFF" opacity="0.65" />
      <rect x="98" y="68" width="4" height="34" fill={primary} opacity="0.6" />
      <rect x="70" y="104" width="60" height="62" rx="5" fill={COFFEE} />
      <rect x="70" y="100" width="60" height="5" fill={accent} />
      <rect
        x="66"
        y="66"
        width="68"
        height="104"
        rx="8"
        fill="none"
        stroke={primary}
        strokeWidth="3"
      />
      <rect x="62" y="60" width="76" height="10" rx="4" fill={primary} />
      <rect x="62" y="164" width="76" height="12" rx="4" fill={primary} />
    </>
  )
}

function Scale({ primary, accent }: ShapeProps) {
  return (
    <>
      <Shadow />
      <rect x="36" y="110" width="128" height="58" rx="12" fill={primary} />
      <rect x="42" y="98" width="116" height="16" rx="6" fill={accent} />
      <rect x="54" y="126" width="62" height="26" rx="5" fill="#1F2A24" />
      <text
        x="85"
        y="144"
        textAnchor="middle"
        fontSize="13"
        fill="#9EF0B5"
        fontFamily="ui-monospace, monospace"
      >
        18.0g
      </text>
      <circle cx="134" cy="139" r="7" fill="#FFFFFF" opacity="0.7" />
      <circle cx="151" cy="139" r="6" fill="#FFFFFF" opacity="0.4" />
    </>
  )
}

function Filters({ primary, accent }: ShapeProps) {
  const cone = 'M54 70 Q100 56 146 70 L118 158 L82 158 Z'
  return (
    <>
      <Shadow />
      <path
        d={cone}
        transform="rotate(-14 100 140)"
        fill={accent}
        stroke={primary}
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d={cone}
        transform="rotate(12 100 140)"
        fill={accent}
        stroke={primary}
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path d={cone} fill={CREAM} stroke={primary} strokeOpacity="0.35" strokeWidth="2" />
      <path
        d="M62 80 L86 150"
        stroke={primary}
        strokeOpacity="0.3"
        strokeWidth="2"
        strokeDasharray="3 4"
      />
      <polygon points="64.8,104 135.2,104 129.5,122 70.5,122" fill={primary} />
      <text
        x="100"
        y="116"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        letterSpacing="1"
        fill={CREAM}
        fontFamily={FONT}
      >
        100 PCS
      </text>
    </>
  )
}

function Mug({ primary, accent }: ShapeProps) {
  return (
    <>
      <Shadow />
      <path
        d="M86 66 Q80 56 86 46 Q92 36 86 26"
        stroke={primary}
        strokeOpacity="0.3"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M112 66 Q106 56 112 46 Q118 36 112 26"
        stroke={primary}
        strokeOpacity="0.3"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M138 98 Q166 98 166 123 Q166 148 138 148"
        fill="none"
        stroke={primary}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M60 86 H140 V150 Q140 174 116 174 H84 Q60 174 60 150 Z"
        fill={CREAM}
        stroke={primary}
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <rect x="56" y="80" width="88" height="10" rx="5" fill={primary} />
      <g transform="rotate(-25 100 130)">
        <ellipse cx="100" cy="130" rx="10" ry="14" fill={accent} />
        <path
          d="M100 118 Q94 130 100 142"
          stroke={CREAM}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </>
  )
}

const SHAPES: Record<ProductArtKind, (props: ShapeProps) => ReactNode> = {
  bag: Bag,
  dripper: Dripper,
  kettle: Kettle,
  grinder: Grinder,
  press: Press,
  scale: Scale,
  filters: Filters,
  mug: Mug,
}

/** Draws a product illustration as inline SVG, so the shop needs no image files or external CDN. */
export function ProductArt({ art, title, className }: ProductArtProps) {
  const Shape = SHAPES[art.kind]

  return (
    <div
      className={cn('flex items-center justify-center overflow-hidden', className)}
      style={{ backgroundColor: art.background }}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-[86%] w-[86%]"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
      >
        <Shape primary={art.primary} accent={art.accent} label={art.label} />
      </svg>
    </div>
  )
}
