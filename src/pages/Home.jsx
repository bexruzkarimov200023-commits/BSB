import { ArrowDown, ArrowRight, ArrowUpRight, CirclePlay, Cpu, MoveUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import RobotArt from '../components/RobotArt.jsx'
import { robots } from '../data/robots.js'

const features = [
  { icon: Cpu, number: '01', title: 'Aqlli texnologiya', text: 'Har bir robot o‘rganadi, moslashadi va siz bilan birga rivojlanadi.' },
  { icon: Sparkles, number: '02', title: 'Inson uchun', text: 'Texnologiya murakkablik qo‘shish uchun emas, hayotni yengillashtirish uchun.' },
  { icon: MoveUpRight, number: '03', title: 'Cheksiz imkoniyat', text: 'Uyda, ishda, ta’limda — robotlar yangi yo‘llarni ochib beradi.' },
]

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-grid-pattern" />
        <div className="mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-3 px-5 pb-12 pt-12 sm:px-8 md:min-h-[690px] md:grid-cols-[1.05fr_.95fr] md:py-12 lg:px-14">
          <div className="hero-copy relative z-10">
            <div className="hero-badge"><span className="live-dot" /> ROBOTLAR OLAMIGA XUSH KELIBSIZ</div>
            <h1 className="hero-title">
              Kelajak<br />
              <span className="hero-title-accent">qo‘lingizda.</span>
            </h1>
            <p className="hero-description">
              Aqlli robotlar bilan tanishing. Ular ishimizni osonlashtiradi, g‘oyalarimizga qanot beradi va kelajakni bugundan boshlaydi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/robots" className="button-lime">Robotlarni ko‘rish <ArrowUpRight size={17} /></Link>
              <Link to="/about" className="hero-text-link"><CirclePlay size={18} /> Biz haqimizda</Link>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true"><span>R</span><span>A</span><span>+</span></div>
              <span><strong>12,000+</strong> kelajak ixlosmandlari</span>
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-art-glow" />
            <RobotArt variant="atlas" className="hero-robot" />
            <div className="float-card float-card-top"><span className="float-card-icon"><Sparkles size={16} /></span><span><strong>Yangi avlod</strong><small>Har kuni yangilanadi</small></span></div>
            <div className="float-card float-card-bottom"><span className="signal-bars"><i /><i /><i /><i /></span><span><strong>98.6%</strong><small>Aniqlik darajasi</small></span></div>
            <div className="hero-index">ROBO SERIES <span>— 001</span></div>
          </div>
        </div>
        <a href="#discover" className="scroll-cue"><ArrowDown size={14} /> PASTGA AYLANING</a>
      </section>

      <section className="stats-strip">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-7 px-5 py-9 sm:px-8 md:grid-cols-4 md:py-10 lg:px-14">
          {[
            ['24/7', 'Tinimsiz yordam'],
            ['4+', 'Robot yo‘nalishlari'],
            ['100%', 'Qiziquvchanlik'],
            ['∞', 'Yangi imkoniyat'],
          ].map(([value, label]) => (
            <div className="stat-item" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section id="discover" className="section-pad">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> IMKONIYATLAR OLAMI</p>
              <h2 className="section-title">Robotlar bilan<br className="hidden sm:block" /> tanishing<span className="text-lime">.</span></h2>
            </div>
            <p className="section-intro">Har biri o‘ziga xos. Har biri ertangi kunni bugun yaqinlashtiradi. Sizga mosini toping.</p>
          </Reveal>
          <div className="robot-card-grid">
            {robots.slice(0, 3).map((robot, index) => (
              <Reveal key={robot.id} delay={index * 100}>
                <Link to={`/robots/${robot.id}`} className={`robot-card art-${robot.accent}`}>
                  <div className="robot-card-top"><span className="card-number">ROBO / {robot.number}</span><span className="card-arrow"><ArrowUpRight size={17} /></span></div>
                  <div className="robot-card-art"><RobotArt variant={robot.id} /></div>
                  <div className="robot-card-info"><div><span className="eyebrow">{robot.category}</span><h3>{robot.name}</h3></div><p>{robot.tagline}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-9 flex justify-center">
            <Link to="/robots" className="button-outline">Barcha robotlar <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-grid" />
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:py-28 lg:px-14">
          <Reveal className="manifesto-side">
            <span className="manifesto-mark">“</span>
            <p className="eyebrow text-lime">BIZNING QARASHIMIZ</p>
            <p className="manifesto-note">Texnologiya inson bilan hamnafas bo‘lganda — haqiqiy kelajak boshlanadi.</p>
          </Reveal>
          <Reveal>
            <h2 className="manifesto-title">Robotlar dunyoni emas, <span>har bir kunimizni</span> o‘zgartiradi.</h2>
            <p className="manifesto-copy">Biz robototexnikani hamma uchun ochiq, tushunarli va foydali qilishga ishonamiz. Katta o‘zgarishlar kichik qiziqishdan boshlanadi.</p>
            <Link to="/about" className="manifesto-link">Hikoyamizni o‘qing <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-12">
            <p className="eyebrow"><span className="eyebrow-dot" /> NEGA ROBO?</p>
            <h2 className="section-title">Kelajakni birga<br />quramiz<span className="text-lime">.</span></h2>
          </Reveal>
          <div className="feature-grid">
            {features.map(({ icon: Icon, number, title, text }, index) => (
              <Reveal key={number} delay={index * 90} className="feature-card">
                <div className="feature-top"><span>{number} / 03</span><Icon size={20} /></div>
                <h3>{title}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-decoration">R</div>
          <p className="eyebrow"><span className="eyebrow-dot" /> SIZ HAM TAYYORMISIZ?</p>
          <h2>Kelajak kutmaydi.<br /><span>Keling, boshlaymiz.</span></h2>
          <Link to="/robots" className="button-dark">Robotlarni kashf etish <ArrowUpRight size={17} /></Link>
          <span className="cta-footnote">QIZIQISH — KELAJAKNING BOSHLANISHI</span>
        </div>
      </section>
    </main>
  )
}
