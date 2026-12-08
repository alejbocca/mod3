import { Route, Routes } from 'react-router'
import { LandingPage } from './pages/LandingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RequestInformationPage } from './pages/RequestInformationPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/solicitud" element={<RequestInformationPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
