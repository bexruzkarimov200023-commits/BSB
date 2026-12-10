import { ArrowLeft, ArrowUpRight, Check, Cpu, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import RobotArt from '../components/RobotArt.jsx'
import { robots } from '../data/robots.js'

export default function RobotDetail() {
  const { id } = useParams()
  const robot = robots.find((item) => item.id === id)

  if (!robot) return <Navigate to="/robots" replace />

  return (
    <main>
      <section className={`detail-hero art-${robot.accent}`}>
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 md:pb-24 lg:px-14">
          <Link to="/robots" className="back-link"><ArrowLeft size={16} /> Robotlar katalogiga</Link>
          <div className="detail-layout">
            <Reveal className="detail-copy">
              <p className="eyebrow">{robot.category} ROBOTI <span className="detail-number">/ ROBO {robot.number}</span></p>
              <h1 className="detail-title">{robot.name}<span>.</span></h1>
              <p className="detail-tagline">{robot.tagline}</p>
              <p className="detail-description">{robot.description}</p>
              <div className="spec-chips">
                {robot.specs.map((spec) => <span key={spec}><Check size={14} /> {spec}</span>)}
              </div>
              <Link to="/contact" className="button-dark mt-9">Batafsil so‘rash <ArrowUpRight size={16} /></Link>
            </Reveal>
            <div className="detail-art">
              <div className="detail-ring" />
              <RobotArt variant={robot.id} />
              <span className="detail-art-index">ROBO / {robot.number}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-12 text-center">
            <p className="eyebrow justify-center"><span className="eyebrow-dot" /> PUXXTA O‘YLANGAN</p>
            <h2 className="section-title">Aqlli. Ishonchli.<br />Doim yoningizda<span className="text-lime">.</span></h2>
          </Reveal>
          <div className="detail-benefits">
            {[
              { icon: Cpu, title: 'Aqlli boshqaruv', text: 'Murakkab vazifalarni tushunib, aniq va samarali bajaradi.' },
              { icon: ShieldCheck, title: 'Xavfsiz hamkor', text: 'Inson bilan xavfsiz ishlash uchun har bir detal o‘ylangan.' },
              { icon: Sparkles, title: 'Oson moslashadi', text: 'Turli muhit va ehtiyojlarga moslashib, yangi imkoniyat ochadi.' },
            ].map(({ icon: Icon, title, text }) => <Reveal key={title} className="benefit-item"><Icon size={22} /><h3>{title}</h3><p>{text}</p></Reveal>)}
          </div>
        </div>
      </section>
      <section className="detail-next">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-14">
          <div><p className="eyebrow">KEYINGI QADAM</p><h2>Bu robot sizga mosmi?</h2></div>
          <Link to="/contact" className="button-lime">Biz bilan gaplashing <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  )
}
