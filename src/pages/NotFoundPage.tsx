import { Link } from 'react-router-dom'
import { BackButton } from '../components/BackButton'

export function NotFoundPage() {
  return (
    <section className="py-12">
      <div className="wrap text-center">
        <BackButton />
        <h1 className="text-[2.5rem] uppercase">Sayfa bulunamadı</h1>
        <p className="mt-2 text-muted">Aradığın sayfa yok veya araç yayında değil.</p>
        <Link className="btn mt-6 inline-flex" to="/">
          Ana sayfaya dön
        </Link>
      </div>
    </section>
  )
}
