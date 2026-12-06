import { Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="bg-amb px-3 py-1.5 text-center text-[0.85rem] font-semibold text-navy">
        Bu sayfa örnek tasarımdır. Araçlar, fiyatlar ve iletişim bilgileri temsilidir.
      </div>
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
