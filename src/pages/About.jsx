import { ArrowUpRight, Compass, Heart, Lightbulb, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const values = [
  { icon: Heart, title: 'Inson — markazda', text: 'Eng yaxshi texnologiya kundalik hayotni sezilmas darajada yaxshilaydi.' },
  { icon: Lightbulb, title: 'Qiziqish — kuchimiz', text: 'Savol berish, sinab ko‘rish va yangi yechimlarni izlashdan to‘xtamaymiz.' },
  { icon: UsersRound, title: 'Hamma uchun', text: 'Robototexnika kelajagi ochiq, tushunarli va hammabop bo‘lishi kerak.' },
]

export default function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24 lg:px-14">
          <p className="eyebrow"><span className="eyebrow-dot" /> BIZ KIMMIZ?</p>
          <div className="about-heading">
            <h1 className="page-title">Kelajakni<br /><span>inson bilan</span> quramiz.</h1>
            <div className="about-intro">
              <span className="about-icon"><Compass size={22} /></span>
              <p>ROBO — inson va texnologiya o‘rtasidagi masofani qisqartirishga ishonadiganlar hamjamiyati.</p>
              <span className="eyebrow mt-6">TOSHKENT · 2025</span>
            </div>
          </div>
          <div className="about-banner">
            <div className="about-banner-grid" />
            <div className="about-banner-copy"><span>ROBO MANIFESTI / 001</span><p>Texnologiya o‘zi maqsad emas.<br /><strong>U ochib beradigan imkoniyat — maqsad.</strong></p></div>
            <span className="about-banner-stamp">R<span>.</span></span>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="section-heading-row">
            <div><p className="eyebrow"><span className="eyebrow-dot" /> QADRIYATLARIMIZ</p><h2 className="section-title">Nimaga<br />ishonamiz<span className="text-lime">.</span></h2></div>
            <p className="section-intro">Kelajakni faqat texnologiya emas, uni qanday ishlatishimiz belgilaydi. Shuning uchun yondashuvimiz sodda.</p>
          </Reveal>
          <div className="feature-grid values-grid">
            {values.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * 90} className="feature-card value-card"><div className="value-icon"><Icon size={20} /></div><h3>{title}</h3><p>{text}</p></Reveal>)}
          </div>
        </div>
      </section>
      <section className="about-quote">
        <Reveal className="mx-auto max-w-[1000px] px-5 py-20 text-center sm:px-8 md:py-28">
          <p className="eyebrow justify-center text-lime"><span className="eyebrow-dot" /> KELAJAK — BIRGALIKDA</p>
          <h2>“Eng muhim ixtiro — insonning <span>tasavvuri.</span> Robotlar esa unga yordam beradi.”</h2>
          <p className="quote-attribution">ROBO HAMJAMIYATI</p>
        </Reveal>
      </section>
      <section className="about-bottom">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-14">
          <div><p className="eyebrow">BIZ BILAN TANISHING</p><h2>Bir savolingiz bormi?</h2></div>
          <Link to="/contact" className="button-lime">Bog‘lanish <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  )
}
