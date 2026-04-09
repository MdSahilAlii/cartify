import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Twitter, Youtube } from 'lucide-react'

const cols = [
  {
    heading: 'Shop',
    links: ['All Products', 'Bags & Leather', 'Fragrance', 'Home Objects', 'New Arrivals'],
  },
  {
    heading: 'Collections',
    links: ['The Edit', 'Maison Series', 'Atelier', 'Archive Sale'],
  },
  {
    heading: 'Company',
    links: ['About Cartify', 'Sustainability', 'Press', 'Careers'],
  },
  {
    heading: 'Help',
    links: ['Shipping & Returns', 'Care Guide', 'Contact', 'FAQ'],
  },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0a0806' }} className="relative overflow-hidden">
      {/* Grain */}
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      {/* Thin gold top line */}
      <div className="divider-gold" />

      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 pt-20 pb-12">

        {/* Top: logo + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-16 border-b border-white/[0.06]">
          <div>
            <Link to="/" className="inline-block mb-6 group">
              <span className="font-display text-4xl font-normal tracking-[0.35em] text-cream-100">CARTIFY</span>
              <div className="h-px mt-1 w-0 group-hover:w-full transition-all duration-700"
                style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }}
              />
            </Link>
            <p className="font-body text-[13px] font-light leading-relaxed text-ink-400 max-w-sm">
              A curated collection of objects worth owning. Quality over quantity, craft over commerce.
            </p>

            <div className="flex items-center gap-6 mt-8">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-ink-500 hover:text-gold-400 transition-colors duration-400">
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:pt-2">
            <p className="eyebrow mb-6">Stay in the edit</p>
            <p className="font-body text-[13px] font-light text-ink-400 mb-8 max-w-xs leading-relaxed">
              New arrivals, limited drops, and stories from our makers. Once a week, never more.
            </p>
            <div className="flex items-end gap-0 max-w-sm">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="input-luxury text-cream-200"
                />
              </div>
              <button className="btn-luxury ml-6 flex-shrink-0">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 border-b border-white/[0.06]">
          {cols.map((col) => (
            <div key={col.heading}>
              <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold-600 mb-6">
                {col.heading}
              </p>
              <ul className="space-y-3.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      to="/shop"
                      className="font-body text-[13px] font-light text-ink-400 hover:text-cream-200 transition-colors duration-300 underline-gold"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-10 text-ink-600">
          <p className="font-body text-[11px] tracking-[0.12em]">
            © 2025 Cartify. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            {['Privacy', 'Terms', 'Accessibility'].map((l) => (
              <a key={l} href="#" className="font-body text-[11px] tracking-wider hover:text-gold-500 transition-colors duration-300">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
