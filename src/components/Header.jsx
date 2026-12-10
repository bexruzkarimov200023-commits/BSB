import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Bosh sahifa', end: true },
  { to: '/robots', label: 'Robotlar' },
  { to: '/about', label: 'Biz haqimizda' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link to="/" className="brand-mark" aria-label="ROBO bosh sahifa" onClick={closeMenu}>
          <span className="brand-symbol">R</span>
          <span>ROBO<span className="brand-period">.</span></span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Asosiy navigatsiya">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="button-dark hidden md:inline-flex">
          Bog‘lanish <ArrowUpRight size={16} />
        </Link>
        <button
          type="button"
          className="menu-toggle md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-menu md:hidden" aria-label="Mobil navigatsiya">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-ink' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="button-dark mt-2 justify-center" onClick={closeMenu}>
            Bog‘lanish <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  )
}
