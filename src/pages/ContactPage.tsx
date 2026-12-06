import { useEffect } from 'react'
import { BackButton } from '../components/BackButton'
import { settings } from '../data/settings'
import {
  hasAdres,
  hasAnyContactInfo,
  hasCalismaSaatleri,
  hasHarita,
  hasTelefon,
  hasWhatsapp,
  mapsEmbedSrc,
  mapsSearchHref,
  siteTitle,
  telHref,
  telefonGosterim,
  waHref,
} from '../utils/contact'

export function ContactPage() {
  useEffect(() => {
    document.title = siteTitle('İletişim')
  }, [])

  const showTelefon = hasTelefon()
  const showWhatsapp = hasWhatsapp()
  const showAdres = hasAdres()
  const showHours = hasCalismaSaatleri()
  const showMap = hasHarita()
  const showAny = hasAnyContactInfo()
  const phoneLabel = telefonGosterim()

  return (
    <section className="py-8 md:py-12">
      <div className="wrap">
        <BackButton />
        <h1 className="text-[clamp(1.75rem,5vw,2.3rem)] uppercase">İletişim</h1>
        <p className="mb-5 mt-1 max-w-[70ch] text-muted">
          Araçları yerinde görmek için gelmeden önce yazmanızı veya aramanızı öneririz.
        </p>

        <div
          className={`grid items-stretch gap-5 ${showMap ? 'min-[900px]:grid-cols-2' : ''}`}
        >
          <div className="flex h-full flex-col rounded-[18px] border border-line bg-card p-5">
            <h2 className="mb-3 text-[1.5rem]">Galeri bilgileri</h2>

            {!showAny ? (
              <p className="m-0 text-muted">İletişim bilgileri yakında eklenecek.</p>
            ) : (
              <div className="flex flex-1 flex-col gap-3">
                {settings.galeriAdi.trim() ? (
                  <p className="m-0 break-words font-semibold">{settings.galeriAdi}</p>
                ) : null}
                {showAdres ? (
                  <p className="m-0 break-words">{settings.adres}</p>
                ) : null}
                {showTelefon && phoneLabel ? (
                  <p className="m-0 break-words">
                    Telefon:{' '}
                    <a
                      className="font-semibold text-ink no-underline hover:underline"
                      href={telHref()}
                    >
                      {phoneLabel}
                    </a>
                  </p>
                ) : null}
                {showHours ? (
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                    {settings.calismaSaatleri.map((h) => (
                      <div key={h.gunler} className="contents">
                        <b className="break-words">{h.gunler}</b>
                        <span className="break-words">{h.saat}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {showTelefon || showWhatsapp ? (
                  <div className="mt-auto flex flex-col gap-3 pt-2 min-[400px]:flex-row min-[400px]:flex-wrap">
                    {showTelefon ? (
                      <a className="btn min-h-11 w-full min-[400px]:w-auto" href={telHref()}>
                        Ara
                      </a>
                    ) : null}
                    {showWhatsapp ? (
                      <a
                        className="btn wa min-h-11 w-full min-[400px]:w-auto"
                        href={waHref(
                          'Merhaba, stoktaki araçlar hakkında bilgi almak istiyorum.',
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {showMap ? (
            <div className="flex min-w-0 flex-col gap-3 min-[900px]:h-full">
              <div className="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
                <iframe
                  title="Galeri konumu"
                  src={mapsEmbedSrc()}
                  className="absolute inset-0 h-full w-full max-w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                className="inline-flex min-h-11 items-center break-words text-[0.95rem] font-semibold text-ink underline-offset-2 hover:underline"
                href={mapsSearchHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Haritada aç
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
