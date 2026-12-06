import { hasTelefon, hasWhatsapp, telHref, waHref } from '../utils/contact'

export function EmptyStockMessage() {
  const showTelefon = hasTelefon()
  const showWhatsapp = hasWhatsapp()

  return (
    <div className="rounded-2xl border border-line bg-card p-8 text-center">
      <p className="text-lg font-semibold">
        Yeni araçlarımız çok yakında. Bilgi için bizi arayın.
      </p>
      {showTelefon || showWhatsapp ? (
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          {showTelefon ? (
            <a className="btn block sm:inline-flex" href={telHref()}>
              Ara
            </a>
          ) : null}
          {showWhatsapp ? (
            <a
              className="btn wa block sm:inline-flex"
              href={waHref('Merhaba, stoktaki araçlar hakkında bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
