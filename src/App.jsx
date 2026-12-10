import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import RobotDetail from './pages/RobotDetail.jsx'
import Robots from './pages/Robots.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-32 text-center sm:px-8">
      <p className="eyebrow">404 — SAHIFA TOPILMADI</p>
      <h1 className="mt-4 text-5xl font-extrabold tracking-[-.06em]">Adashib qoldingiz.</h1>
      <a href="/" className="button-dark mx-auto mt-8 w-fit">Bosh sahifaga qaytish</a>
    </main>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Header />
      <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/robots" element={<Robots />} />
          <Route path="/robots/:id" element={<RobotDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
