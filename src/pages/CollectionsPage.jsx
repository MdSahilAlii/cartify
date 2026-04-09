import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MoveRight } from 'lucide-react'
import { collections } from '../data/products'
import { useReveal, useParallax } from '../hooks/useScrollAnimation'

function Hero() {
  const pRef = useParallax(0.2)
  return (
    <section className="relative pt-36 pb-24 min-h-[65vh] flex items-end overflow-hidden"
      style={{ background: '#0a0806' }}>
      <div className="parallax-outer absolute inset-0">
        <div ref={pRef} className="parallax-inner absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=88"
            alt="Collections"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
      </div>
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, #0a0806 0%, rgba(10,8,6,0.4) 100%)' }}
      />
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-[1480px] mx-auto px-8 lg:px-16 pb-8 w-full">
        <p className="eyebrow text-gold-400 mb-7">Discover</p>
        <h1 className="font-display text-[clamp(3.5rem,9vw,10rem)] font-normal text-cream-50 leading-[0.9]">
          Our
          <br />
          <em className="italic text-gold-400">Collections</em>
        </h1>
      </div>
    </section>
  )
}

function CollectionFeature({ col, index }) {
  const textRef = useReveal()
  const imgRef  = useParallax(0.12)
  const isEven  = index % 2 === 0
  const bg      = index % 2 === 0 ? 'bg-cream-100 dark:bg-obsidian' : 'bg-white dark:bg-obsidian-surface'

  return (
    <section className={`py-24 lg:py-36 ${bg} overflow-hidden`}>
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>

          {/* Image */}
          <div className={`relative ${!isEven ? 'lg:order-2' : ''}`}>
            <div className="parallax-outer aspect-portrait overflow-hidden reveal-scale">
              <div ref={imgRef} className="parallax-inner w-full h-[130%] -mt-[15%]">
                <img src={col.image} alt={col.title}
                  className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
            {/* Corner decoration */}
            <div className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} w-32 h-32 pointer-events-none`}
              style={{ border: '1px solid rgba(201,168,76,0.2)' }}
            />
            <span className={`absolute top-8 ${isEven ? '-right-4' : '-left-4'} font-body text-[9px] tracking-[0.3em] uppercase text-gold-600 vertical-rl opacity-60 bg-cream-100 dark:bg-obsidian px-1 py-2`}>
              {col.accent}
            </span>
          </div>

          {/* Text */}
          <div ref={textRef}
            className={`${isEven ? 'reveal-right' : 'reveal-left'} ${!isEven ? 'lg:order-1' : ''}`}>
            {/* Deco number */}
            <div className="relative">
              <span className="deco-num absolute -top-4 -left-4 opacity-60">
                0{index + 1}
              </span>
            </div>

            <p className="eyebrow mb-6 relative z-10">{col.subtitle}</p>
            <h2 className="font-display text-[clamp(2.5rem,4.5vw,5.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0] mb-6 relative z-10">
              {col.title}
            </h2>
            <p className="font-garamond italic text-xl leading-relaxed text-ink-500 dark:text-ink-300 mb-5">
              {col.description}
            </p>
            <p className="font-body text-sm font-light text-ink-400 leading-relaxed mb-10 max-w-md">
              Each object in this collection has been handled and considered by our curatorial team before inclusion. Nothing reaches you without our full confidence.
            </p>

            <div className="flex items-center gap-6">
              <Link to="/shop" className="btn-dark">
                <span>Shop the Collection</span>
                <ArrowRight size={12} />
              </Link>
              {col.tag === 'limited' && (
                <span className="font-body text-[9px] tracking-[0.28em] uppercase text-gold-600">
                  Limited availability
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function DropSection() {
  const ref = useReveal()
  const pRef = useParallax(0.15)

  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#0a0806' }}>
      <div className="parallax-outer absolute inset-0">
        <div ref={pRef} className="parallax-inner absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=85"
            alt=""
            className="w-full h-full object-cover opacity-20"
            loading="lazy"
          />
        </div>
      </div>
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      <div ref={ref} className="reveal relative z-10 max-w-3xl mx-auto px-8 text-center">
        <p className="eyebrow justify-center text-gold-500 mb-7">Exclusive Access</p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,7rem)] font-normal text-cream-50 leading-[0.92] mb-6">
          New drop every
          <br />
          <em className="italic text-gold-400">Thursday.</em>
        </h2>
        <p className="font-garamond italic text-xl text-ink-400 max-w-md mx-auto mb-10">
          Weekly drops are limited and sell fast. Join the list to get 48h early access.
        </p>
        <div className="flex gap-0 max-w-sm mx-auto"
          style={{ border: '1px solid rgba(201,168,76,0.2)' }}>
          <input type="email" placeholder="your@email.com"
            className="input-luxury flex-1 px-5 text-cream-200 placeholder:text-ink-600"
          />
          <button className="btn-luxury border-none bg-gold-500 text-ink-950 px-6 flex-shrink-0 hover:bg-gold-400">
            <span>Join</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default function CollectionsPage() {
  return (
    <main>
      <Hero />
      {collections.map((col, i) => (
        <CollectionFeature key={col.id} col={col} index={i} />
      ))}
      <DropSection />
    </main>
  )
}
