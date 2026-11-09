import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ServicePage } from './pages/ServicePage'
import { Quiz } from './pages/Quiz'
import { Privacy } from './pages/Privacy'
import { MedicalDisclaimer } from './pages/MedicalDisclaimer'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="uslugi/:slug" element={<ServicePage />} />
          <Route path="vaprosnik" element={<Quiz />} />
          <Route path="poveritelnost" element={<Privacy />} />
          <Route path="otkaz-ot-otgovornost" element={<MedicalDisclaimer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
