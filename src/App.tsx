import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { cars } from './data/cars'
import { settings } from './data/settings'
import { AboutPage } from './pages/AboutPage'
import { CarDetailPage } from './pages/CarDetailPage'
import { CarsPage } from './pages/CarsPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { LoanPage } from './pages/LoanPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { warnEmptyContactFields } from './utils/contact'
import { validateDevData } from './utils/validateData'

export default function App() {
  useEffect(() => {
    warnEmptyContactFields()
    void validateDevData(cars, settings.taksitPlanlari)
  }, [])

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/araclar" element={<CarsPage />} />
          <Route path="/arac/:id" element={<CarDetailPage />} />
          <Route path="/taksit" element={<LoanPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
