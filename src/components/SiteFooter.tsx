import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { settings } from '../data/settings'
import {
  hasAdres,
  hasGaleriAdi,
  hasTelefon,
  hasWhatsapp,
  telHref,
  waHref,
} from '../utils/contact'

export function SiteFooter() {
  const showTelefon = hasTelefon()
  const showWhatsapp = hasWhatsapp()
  const showAdres = hasAdres()
  const phoneLabel = settings.telefonGosterim.trim() || settings.telefon.trim()

  return (
    <footer className="mt-auto bg-navy px-4 pb-[calc(1.6rem+env(safe-area-inset-bottom,0px))] pt-6 text-center text-[0.9rem] text-[#9FB0C4]">
      <div className="mb-4 flex justify-center">
        <Logo size="footer" />
      </div>

      <div className="mb-3 flex flex-wrap justify-center gap-4">
        <Link className="text-[#9FB0C4] no-underline hover:text-white" to="/araclar">
          Araçlar
        </Link>
        <Link className="text-[#9FB0C4] no-underline hover:text-white" to="/taksit">
          Taksit
        </Link>
        <Link className="text-[#9FB0C4] no-underline hover:text-white" to="/iletisim">
          İletişim
        </Link>
      </div>

      {(showAdres || showTelefon || showWhatsapp) && (
        <div className="mb-3 flex flex-col items-center gap-1">
          {showAdres ? <p className="m-0 break-words">{settings.adres}</p> : null}
          {showTelefon ? (
            <a className="text-[#9FB0C4] no-underline hover:text-white" href={telHref()}>
              {phoneLabel}
            </a>
          ) : null}
          {showWhatsapp ? (
            <a
              className="text-[#9FB0C4] no-underline hover:text-white"
              href={waHref('Merhaba, bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
      )}

      <p className="m-0">{hasGaleriAdi() ? `© ${settings.galeriAdi}` : '© Galeri'}</p>
    </footer>
  )
}
