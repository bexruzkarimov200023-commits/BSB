import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import RobotArt from '../components/RobotArt.jsx'
import { categories, robots } from '../data/robots.js'

export default function Robots() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const filteredRobots = useMemo(() => robots.filter((robot) => {
    const matchesCategory = category === 'all' || robot.categoryKey === category
    const matchesQuery = `${robot.name} ${robot.category} ${robot.tagline}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  }), [category, query])

  return (
    <main>
      <section className="page-hero">
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 md:pb-16 md:pt-24 lg:px-14">
          <p className="eyebrow"><span className="eyebrow-dot" /> ROBO KATALOGI</p>
          <div className="page-hero-row">
            <h1 className="page-title">Har bir vazifa<br />uchun <span>bir robot.</span></h1>
            <p className="page-lede">Uy, ta’lim va sanoat uchun yaratilgan aqlli yordamchilar. Kelajakka mos sherigingizni tanlang.</p>
          </div>
          <div className="catalog-toolbar">
            <div className="filter-list" role="group" aria-label="Robotlarni turiga ko‘ra saralash">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={`filter-pill ${category === item.value ? 'filter-pill-active' : ''}`}
                  onClick={() => setCategory(item.value)}
                  aria-pressed={category === item.value}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <label className="search-field">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Robot qidirish..." aria-label="Robot qidirish" />
            </label>
          </div>
        </div>
      </section>

      <section className="catalog-section">
        <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-14">
          <p className="catalog-count"><span>{String(filteredRobots.length).padStart(2, '0')}</span> TA ROBOT TOPILDI</p>
          {filteredRobots.length ? (
            <div className="robot-card-grid catalog-grid">
              {filteredRobots.map((robot, index) => (
                <Reveal key={robot.id} delay={index * 70}>
                  <Link to={`/robots/${robot.id}`} className={`robot-card art-${robot.accent}`}>
                    <div className="robot-card-top"><span className="card-number">ROBO / {robot.number}</span><span className="card-arrow"><ArrowRight size={17} /></span></div>
                    <div className="robot-card-art"><RobotArt variant={robot.id} /></div>
                    <div className="robot-card-info">
                      <div><span className="eyebrow">{robot.category}</span><h3>{robot.name}</h3></div>
                      <p>{robot.tagline}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state"><span>¯\_(ツ)_/¯</span><h2>Hozircha robot topilmadi.</h2><p>Boshqa so‘z bilan qidirib ko‘ring yoki filtrni o‘zgartiring.</p><button className="button-outline mt-5" onClick={() => { setCategory('all'); setQuery('') }}>Filtrlarni tozalash</button></div>
          )}
        </div>
      </section>
    </main>
  )
}
