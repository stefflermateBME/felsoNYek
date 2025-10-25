import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Kezdőlap' },
  { path: '/about', label: 'Rólunk' },
  { path: '/management', label: 'Vezetőség' },
  { path: '/hunting', label: 'Vadászat' },
  { path: '/membership', label: 'Tagság' },
  { path: '/guest', label: 'Vendégvadászat' },
  { path: '/news', label: 'Hírek' },
  { path: '/documents', label: 'Dokumentumok' },
  { path: '/gallery', label: 'Galéria' }
]

const linkClass = ({ isActive }) =>
  [
    'nav-link text-sm font-medium text-slate-100/80',
    isActive ? 'nav-link-active text-[#ffe2a3]' : 'hover:text-white'
  ].join(' ')

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleMenu = () => setOpen((value) => !value)
  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-6 z-40">
      <div className="container">
        <div className="nav-surface flex items-center justify-between gap-2 md:gap-4">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#f0ce88] to-[#c4933f] text-[#0f140d] font-bold flex items-center justify-center shadow">
              F
            </div>
            <div>
              <p className="site-title text-base text-white group-hover:text-[#ffe2a3] transition-colors">
                Felsőnyék-Fürgedi
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-200/70">
                Vadásztársaság
              </p>
            </div>
          </Link>

        <nav className="hidden md:flex flex-1 items-center justify-center gap-1 flex-wrap">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 pr-3">
            <Link to="/contact" className="btn btn-nav">
              Kapcsolatfelvétel
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-full bg-white/10 p-2 mr-2 text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe2a3]"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-label="Navigációs menü megnyitása"
          >
            <span className="text-xl">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden mt-3">
          <div className="container">
            <ul className="glass flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      [
                        'block rounded-md px-3 py-2 text-sm font-medium text-slate-100/85 transition-colors',
                        isActive ? 'bg-white/10 text-[#ffe2a3]' : 'hover:bg-white/5 hover:text-white'
                      ].join(' ')
                    }
                    onClick={closeMenu}
                    aria-label={`Navigáció: ${item.label}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <NavLink
                  to="/contact"
                  className="btn btn-nav w-full justify-center"
                  onClick={closeMenu}
                  aria-label="Navigáció: Kapcsolatfelvétel"
                >
                  Kapcsolatfelvétel
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  )
}
