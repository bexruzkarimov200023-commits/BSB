import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand-mark footer-brand">
              <span className="brand-symbol">R</span>
              <span>ROBO<span className="brand-period">.</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">
              Texnologiya va insoniyat uchrashgan joy. Kelajakni birga kashf qilamiz.
            </p>
          </div>
          <div className="footer-links">
            <span className="eyebrow text-white/40">SAYT XARITASI</span>
            <Link to="/robots">Robotlar</Link>
            <Link to="/about">Biz haqimizda</Link>
            <Link to="/contact">Bog‘lanish</Link>
          </div>
          <Link to="/robots" className="footer-cta">
            Kelajakni kashf eting <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ROBO. Barcha huquqlar himoyalangan.</span>
          <span>Inson uchun yaratilgan. Kelajak uchun qurilgan.</span>
        </div>
      </div>
    </footer>
  )
}
