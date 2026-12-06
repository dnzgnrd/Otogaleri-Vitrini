import type { InfoIconId } from '../types'

interface InfoIconProps {
  name: InfoIconId
  className?: string
}

export function InfoIcon({ name, className = 'h-6 w-6' }: InfoIconProps) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 10v6M12 7h.01" />
        </svg>
      )
    case 'inspect':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
        </svg>
      )
    case 'deal':
      return (
        <svg {...common}>
          <path d="M7 11V7a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" />
          <path d="M17 11V8a2 2 0 0 0-2-2h0a2 2 0 0 0-2 2v1" />
          <path d="M4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
        </svg>
      )
    case 'chat':
      return (
        <svg {...common}>
          <path d="M21 12a8 8 0 0 1-11.3 7.3L4 21l1.8-4.5A8 8 0 1 1 21 12Z" />
        </svg>
      )
    case 'car':
      return (
        <svg {...common}>
          <path d="M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5" />
          <path d="M5 13h14v4H5z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
        </svg>
      )
    case 'check':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12l2.5 2.5L16 9" />
        </svg>
      )
    case 'swap':
      return (
        <svg {...common}>
          <path d="M7 7h11l-2-2M17 17H6l2 2M17 7v4M7 17v-4" />
        </svg>
      )
    default:
      return null
  }
}
