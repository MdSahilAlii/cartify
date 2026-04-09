import React, { useState, useMemo, useEffect, useRef } from 'react'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useReveal } from '../hooks/useScrollAnimation'

const sortOpts = [
  { label: 'Featured',          value: 'featured' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Highest Rated',     value: 'rating' },
]

export default function ShopPage() {
  const [cat, setCat]   = useState('all')
  const [sort, setSort] = useState('featured')
  const headRef = useReveal()

  const filtered = useMemo(() => {
    let list = cat === 'all' ? products : products.filter(p => p.category === cat)
    if (sort === 'price-asc')  return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating')     return [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [cat, sort])

  return (
    <main className="min-h-screen bg-cream-100 dark:bg-obsidian pt-28">

      {/* ── Header ───────────────────────────────────── */}
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 pt-16 pb-12">
        <div ref={headRef} className="reveal">
          <p className="eyebrow mb-5">Browse</p>
          <h1 className="font-display text-[clamp(3rem,7vw,7.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[0.95]">
            The Shop
          </h1>
          <p className="font-garamond italic text-lg text-ink-400 dark:text-ink-400 mt-4">
            {products.length} pieces, each chosen for their craft.
          </p>
        </div>
      </div>

      {/* ── Filter/Sort bar ───────────────────────────── */}
      <div className="sticky top-[60px] z-30 border-y"
        style={{
          borderColor: 'rgba(201,168,76,0.14)',
          background: 'rgba(250,246,240,0.92)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="dark:bg-obsidian/90 dark:border-white/5">
          <div className="max-w-[1480px] mx-auto px-8 lg:px-16 py-4 flex items-center justify-between gap-6">

            {/* Category tabs */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {categories.map(({ label, value }) => (
                <button key={value} onClick={() => setCat(value)}
                  className={`whitespace-nowrap px-5 py-2 font-body text-[10px] tracking-[0.25em] uppercase transition-all duration-400 ${
                    cat === value
                      ? 'bg-ink-950 dark:bg-cream-100 text-cream-100 dark:text-ink-950'
                      : 'text-ink-400 dark:text-ink-400 hover:text-ink-800 dark:hover:text-cream-200'
                  }`}>
                  {label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative flex-shrink-0">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="appearance-none bg-transparent font-body text-[10px] tracking-[0.2em] uppercase text-ink-500 dark:text-ink-400 pl-3 pr-8 py-2 outline-none border border-ink-200/50 dark:border-white/10 hover:border-gold-500/40 transition-colors cursor-none"
              >
                {sortOpts.map(o => (
                  <option key={o.value} value={o.value}
                    className="dark:bg-obsidian-raised normal-case tracking-normal font-sans text-sm">
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-ink-400" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────── */}
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 py-14">
        {filtered.length === 0 ? (
          <div className="text-center py-28">
            <p className="font-display text-3xl italic text-ink-300 dark:text-ink-600">No pieces found</p>
          </div>
        ) : (
          <>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ink-300 dark:text-ink-600 mb-10">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-10">
              {filtered.map((p, i) => (
                <div key={p.id} className={`reveal d${(i % 4) + 1}`}>
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
