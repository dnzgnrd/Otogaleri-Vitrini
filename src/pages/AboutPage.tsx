import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { InfoIcon } from '../components/InfoIcon'
import { settings } from '../data/settings'
import { siteTitle } from '../utils/contact'

export function AboutPage() {
  useEffect(() => {
    document.title = siteTitle('Hakkımızda')
  }, [])

  const nedenAktif = settings.nedenBiz.filter((item) => item.aktif)

  return (
    <section className="py-8 md:py-12">
      <div className="wrap">
        <BackButton />
        <h1 className="text-[clamp(1.75rem,5vw,2.3rem)] uppercase">Hakkımızda</h1>

        <div className="mt-5 max-w-[70ch] space-y-4">
          {settings.hakkimizda.map((paragraf) => (
            <p key={paragraf.slice(0, 24)} className="m-0 text-[1.05rem] leading-relaxed text-muted">
              {paragraf}
            </p>
          ))}
        </div>

        {nedenAktif.length > 0 ? (
          <div className="mt-10">
            <h2 className="text-[clamp(1.5rem,4vw,2rem)] uppercase">Neden biz</h2>
            <p className="mb-5 mt-1 max-w-[70ch] text-muted">
              Galerimizi tercih etmeniz için birkaç neden.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nedenAktif.map((item) => (
                <div
                  key={item.baslik}
                  className="flex h-full flex-col rounded-2xl border border-line bg-card p-5"
                >
                  <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-amb/15 text-amb">
                    <InfoIcon name={item.ikon} />
                  </span>
                  <b className="mb-2 block font-condensed text-[1.4rem] leading-tight">
                    {item.baslik}
                  </b>
                  <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{item.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex max-w-[70ch] flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link className="btn block sm:inline-flex" to="/araclar">
            Araçlara göz at
          </Link>
          <Link className="btn ghost block sm:inline-flex" to="/iletisim">
            İletişime geç
          </Link>
        </div>
      </div>
    </section>
  )
}
