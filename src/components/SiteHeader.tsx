import { useEffect, useId, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from './Logo'
import { hasTelefon, telHref } from '../utils/contact'

const NAV = [
  { to: '/', label: 'Ana sayfa', end: true },
  { to: '/araclar', label: 'Araçlar' },
  { to: '/taksit', label: 'Taksit hesapla' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-medium no-underline ${isActive ? 'text-white' : 'text-[#C9D6E6] hover:text-white'}`

  return (
    <header className="sticky top-0 z-30 bg-navy text-white">
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-3">
        <div className="min-w-0 flex-1 lg:flex-none">
          <Logo size="header" onNavigate={() => setOpen(false)} />
        </div>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-2">
          {hasTelefon() ? (
            <a className="btn sm whitespace-nowrap" href={telHref()}>
              Hemen ara
            </a>
          ) : null}
          <button
            type="button"
            className="grid h-11 w-11 flex-none place-items-center rounded-lg border border-[#3A5578] text-xl lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
          />
          <div
            id={panelId}
            className="absolute left-0 right-0 top-16 z-50 border-t border-[#2A4468] bg-navy px-4 py-4 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `min-h-11 rounded-lg px-3 py-3 no-underline ${isActive ? 'bg-[#16314F] text-white' : 'text-[#C9D6E6]'}`
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </>
      ) : null}
    </header>
  )
}
