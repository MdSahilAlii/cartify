import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Moon, Sun, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

const NAV_LINKS = [
  { label: 'Shop',        to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About',       to: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems } = useCart()
  const { isDark, toggle } = useTheme()
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <>
      {/* ── Desktop / Main Nav ─────────────────────────── */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${scrolled ? 'nav-scrolled py-4' : 'py-7 bg-transparent'}`}>
        <nav className="max-w-[1480px] mx-auto px-8 lg:px-16 flex items-center justify-between">

          {/* Left nav links */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.slice(0, 2).map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`underline-gold font-body text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                    pathname === to
                      ? 'text-gold-500'
                      : scrolled
                        ? 'text-ink-600 dark:text-cream-300 hover:text-ink-950 dark:hover:text-cream-100'
                        : 'text-cream-200/80 hover:text-cream-100'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Center logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group">
            <span className={`font-display font-normal tracking-[0.35em] text-xl transition-colors duration-500 ${
              scrolled ? 'text-ink-950 dark:text-cream-100' : 'text-cream-50'
            }`}>
              CARTIFY
            </span>
            <span className="block h-px w-0 group-hover:w-full transition-all duration-500"
              style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }}
            />
          </Link>

          {/* Right nav */}
          <div className="flex items-center gap-8">
            <ul className="hidden md:flex items-center gap-10">
              {NAV_LINKS.slice(2).map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`underline-gold font-body text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                      pathname === to
                        ? 'text-gold-500'
                        : scrolled
                          ? 'text-ink-600 dark:text-cream-300 hover:text-ink-950 dark:hover:text-cream-100'
                          : 'text-cream-200/80 hover:text-cream-100'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Icons */}
            <div className="flex items-center gap-5">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className={`transition-colors duration-300 ${
                  scrolled ? 'text-ink-500 dark:text-cream-300 hover:text-gold-500' : 'text-cream-200/70 hover:text-cream-100'
                }`}
              >
                {isDark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
              </button>

              <Link
                to="/cart"
                aria-label="Cart"
                className={`relative transition-colors duration-300 ${
                  scrolled ? 'text-ink-500 dark:text-cream-300 hover:text-gold-500' : 'text-cream-200/70 hover:text-cream-100'
                }`}
              >
                <ShoppingBag size={16} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold-500 text-ink-950 text-[9px] font-tenor rounded-full flex items-center justify-center leading-none">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                className={`md:hidden transition-colors duration-300 ${
                  scrolled ? 'text-ink-600 dark:text-cream-300' : 'text-cream-200/80'
                }`}
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Menu"
              >
                {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu (reveal from top) ─────────────── */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {/* Decorative lines */}
        <div className="absolute left-12 top-0 bottom-0 divider-v w-px opacity-20" />
        <div className="absolute right-12 top-0 bottom-0 divider-v w-px opacity-20" />

        <nav className="flex flex-col items-center gap-8">
          {[{ label: 'Home', to: '/' }, ...NAV_LINKS, { label: 'Cart', to: '/cart' }].map(({ label, to }, i) => (
            <Link
              key={to}
              to={to}
              className={`font-display text-5xl font-light italic text-cream-100 hover:text-gold-400 transition-all duration-500 ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: menuOpen ? `${i * 70 + 300}ms` : '0ms' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div
          className={`absolute bottom-12 flex items-center gap-4 transition-all duration-700 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: menuOpen ? '700ms' : '0ms' }}
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold-600">Free worldwide shipping</span>
        </div>
      </div>

      {/* ── Announcement bar ───────────────────────────── */}
      <div className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        {/* nothing — space for nav */}
      </div>
    </>
  )
}
