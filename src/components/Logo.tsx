import { Link } from 'react-router-dom'
import { settings } from '../data/settings'
import { hasGaleriAdi } from '../utils/contact'

type LogoProps = {
  size?: 'header' | 'footer'
  onNavigate?: () => void
}

export function Logo({ size = 'header', onNavigate }: LogoProps) {
  const name = hasGaleriAdi() ? settings.galeriAdi.trim() : ''
  const label = name ? `${name} ana sayfa` : 'Ana sayfa'
  const svgClass = size === 'footer' ? 'h-auto w-12' : 'h-auto w-14 sm:w-16'

  return (
    <Link
      to="/"
      aria-label={label}
      onClick={onNavigate}
      className="logo-link group flex min-h-11 min-w-0 items-center gap-2 text-white no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amb)]"
    >
      <svg
        className={`block flex-none ${svgClass}`}
        viewBox="-8 -6 72 46"
        aria-hidden="true"
      >
        <g>
          <circle
            className="logo-puff"
            style={{ ['--d' as string]: '0s' }}
            cx="11"
            cy="28"
            r="2.5"
          />
          <circle
            className="logo-puff"
            style={{ ['--d' as string]: '.55s' }}
            cx="11"
            cy="28"
            r="3"
          />
          <circle
            className="logo-puff"
            style={{ ['--d' as string]: '1.1s' }}
            cx="11"
            cy="28"
            r="3.5"
          />
          <circle
            className="logo-puff"
            style={{ ['--d' as string]: '1.65s' }}
            cx="11"
            cy="28"
            r="3"
          />
        </g>
        <g className="logo-car">
          <rect x="12" y="26.5" width="8" height="3" rx="1.5" fill="#9FB0C4" />
          <path
            d="M18 28L20 22Q22 19 28 18L34 12Q36 10 40 10L50 10Q53 10 55 13L58 18Q62 19 62 23L62 28Q62 30 60 30L20 30Q18 30 18 28Z"
            fill="#E5383B"
          />
          <path d="M36 12.5H49.5Q51 12.5 52 14L54 17.5H32Z" fill="#BFD9F2" />
          <circle cx="28" cy="30" r="5" fill="#0E1B2C" stroke="#C9D6E6" strokeWidth="2" />
          <circle cx="28" cy="30" r="1.6" fill="#C9D6E6" />
          <circle cx="52" cy="30" r="5" fill="#0E1B2C" stroke="#C9D6E6" strokeWidth="2" />
          <circle cx="52" cy="30" r="1.6" fill="#C9D6E6" />
          <rect x="59.5" y="22" width="3" height="2.5" rx="1" fill="#FFE08A" />
        </g>
      </svg>
      {name ? (
        <span
          className={`min-w-0 truncate font-condensed font-bold leading-tight ${
            size === 'footer'
              ? 'text-[1.15rem]'
              : 'hidden text-[clamp(1rem,3.6vw,1.6rem)] min-[380px]:inline'
          }`}
        >
          {name}
        </span>
      ) : null}
    </Link>
  )
}
