import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MoveRight } from 'lucide-react'
import { products, collections, testimonials, pressLogos } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useReveal, useParallax } from '../hooks/useScrollAnimation'

/* ─── Hero ──────────────────────────────────────────────────── */
function Hero() {
  const [ready, setReady] = useState(false)
  const parallaxRef = useParallax(0.22)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120)
    return () => clearTimeout(t)
  }, [])

  const cl = (delay) =>
    `transition-all duration-1000 ${ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      style={{ background: '#0a0806' }}>

      {/* Parallax image */}
      <div className="parallax-outer absolute inset-0">
        <div ref={parallaxRef} className="parallax-inner absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=90"
            alt="Hero"
            className="w-full h-full object-cover"
            style={{ opacity: 0.38 }}
          />
        </div>
      </div>

      {/* Gradient layers */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, #0a0806 0%, rgba(10,8,6,0.6) 40%, rgba(10,8,6,0.1) 100%)' }}
      />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 70% 50%, transparent 40%, rgba(10,8,6,0.5) 100%)' }}
      />

      {/* Grain */}
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      {/* Decorative gold lines */}
      <div className="absolute top-0 left-[12%] w-px h-full opacity-10"
        style={{ background: 'linear-gradient(to bottom, transparent 15%, #c9a84c 50%, transparent 85%)' }}
      />
      <div className="absolute top-0 right-[18%] w-px h-1/2 opacity-8"
        style={{ background: 'linear-gradient(to bottom, transparent, #c9a84c, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1480px] mx-auto px-8 lg:px-16 pb-24 lg:pb-32 w-full">
        {/* Small label */}
        <div className={cl(200)} style={{ transitionDelay: '200ms' }}>
          <p className="eyebrow text-gold-400 mb-8">New Season — 2025</p>
        </div>

        {/* Headline */}
        <h1 className="font-display text-cream-50 leading-[0.92] mb-10">
          <span className={`block text-[clamp(3.5rem,9vw,9.5rem)] font-normal ${cl(0)}`}
            style={{ transitionDelay: '350ms' }}>
            Objects
          </span>
          <span className={`block text-[clamp(3.5rem,9vw,9.5rem)] font-light italic text-gold-400 ${cl(0)}`}
            style={{ transitionDelay: '500ms' }}>
            worth
          </span>
          <span className={`block text-[clamp(3.5rem,9vw,9.5rem)] font-normal ${cl(0)}`}
            style={{ transitionDelay: '650ms' }}>
            owning.
          </span>
        </h1>

        {/* Sub + CTA */}
        <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-8 ${cl(0)}`}
          style={{ transitionDelay: '800ms' }}>
          <p className="font-garamond text-lg italic font-light text-cream-300/70 max-w-xs leading-relaxed">
            Curated with care for those who believe beautiful things are worth the wait.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/shop" className="btn-luxury">
              <span>Explore Shop</span>
              <ArrowRight size={12} />
            </Link>
            <Link to="/collections"
              className="font-body text-[10px] tracking-[0.28em] uppercase text-cream-300/60 hover:text-gold-400 transition-colors duration-400 flex items-center gap-2">
              <span>Collections</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className={`flex items-center gap-12 mt-16 pt-12 ${cl(0)}`}
          style={{
            transitionDelay: '1000ms',
            borderTop: '1px solid rgba(201,168,76,0.12)',
          }}>
          {[
            { val: '340+', label: 'Curated Pieces' },
            { val: '48',   label: 'Artisan Makers' },
            { val: '18',   label: 'Countries' },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col">
              <span className="font-display text-3xl font-normal text-cream-100 leading-none mb-1">{val}</span>
              <span className="font-body text-[9px] tracking-[0.28em] uppercase text-ink-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className={`absolute bottom-10 right-12 flex flex-col items-center gap-3 ${cl(0)}`}
        style={{ transitionDelay: '1200ms' }}>
        <span className="font-body text-[9px] tracking-[0.28em] uppercase text-ink-400 vertical-rl">Scroll</span>
        <div className="scroll-cue-line" />
      </div>
    </section>
  )
}

/* ─── Ticker ────────────────────────────────────────────────── */
function Ticker() {
  const items = [
    'New Arrivals', '✦', 'Summer Edit', '✦', 'Artisan Craft', '✦',
    'Leather Goods', '✦', 'Limited Editions', '✦', 'The Maison Series', '✦',
    'Free Worldwide Shipping', '✦', 'Authenticated Pieces', '✦',
  ]
  const double = [...items, ...items, ...items, ...items]

  return (
    <div className="relative overflow-hidden border-y py-3.5"
      style={{
        borderColor: 'rgba(201,168,76,0.18)',
        background: 'linear-gradient(90deg, #100e09 0%, #1a1510 50%, #100e09 100%)',
      }}>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {double.map((item, i) => (
            <span key={i}
              className={`inline-block mx-7 font-body text-[10px] tracking-[0.28em] uppercase ${
                item === '✦' ? 'text-gold-600' : 'text-ink-400'
              }`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Featured Collections ──────────────────────────────────── */
function FeaturedCollections() {
  const headRef = useReveal()

  return (
    <section className="py-28 lg:py-40 bg-cream-100 dark:bg-obsidian">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">

        {/* Header */}
        <div ref={headRef} className="reveal flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-20 gap-6">
          <div>
            <p className="eyebrow mb-5">Featured</p>
            <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0]">
              Collections
            </h2>
          </div>
          <Link to="/collections"
            className="font-body text-[10px] tracking-[0.28em] uppercase text-ink-400 hover:text-gold-600 transition-colors duration-400 flex items-center gap-3 group">
            <span>View all collections</span>
            <span className="w-8 h-px bg-ink-200 dark:bg-ink-700 group-hover:bg-gold-500 group-hover:w-12 transition-all duration-500" />
          </Link>
        </div>

        {/* 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {collections.map((col, i) => (
            <CollectionTile key={col.id} col={col} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CollectionTile({ col, index }) {
  const ref = useReveal()

  return (
    <Link
      to="/shop"
      ref={ref}
      className={`reveal d${index + 1} group relative overflow-hidden block`}
      style={{ aspectRatio: index === 1 ? '3/4.5' : '3/4' }}
    >
      {/* Image */}
      <img
        src={col.image}
        alt={col.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-silk group-hover:scale-[1.07]"
        loading="lazy"
      />

      {/* Overlays */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,8,6,0.85) 0%, rgba(10,8,6,0.1) 60%)' }}
      />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: 'rgba(10,8,6,0.18)' }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-8">
        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-gold-400 mb-3 block">
          {col.accent}
        </span>
        <h3 className="font-display text-3xl font-normal text-cream-100 leading-tight mb-2">
          {col.title}
        </h3>
        <p className="font-garamond italic text-cream-200/60 text-base mb-5 max-h-0 overflow-hidden group-hover:max-h-16 transition-all duration-700">
          {col.description}
        </p>
        <span className="font-body text-[10px] tracking-[0.28em] uppercase text-gold-400 flex items-center gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
          Discover <MoveRight size={11} />
        </span>
      </div>

      {/* Corner bracket */}
      <div className="absolute top-5 left-5 w-8 h-8 border-t border-l opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ borderColor: '#c9a84c' }} />
      <div className="absolute bottom-5 right-5 w-8 h-8 border-b border-r opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ borderColor: '#c9a84c' }} />
    </Link>
  )
}

/* ─── New Arrivals ──────────────────────────────────────────── */
function NewArrivals() {
  const headRef = useReveal()

  return (
    <section className="py-28 lg:py-40 bg-white dark:bg-obsidian-surface">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div ref={headRef} className="reveal text-center mb-16 lg:mb-20">
          <p className="eyebrow justify-center mb-5">Handpicked</p>
          <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0]">
            New Arrivals
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {products.slice(0, 4).map((p, i) => (
            <div key={p.id} className={`reveal d${i + 1}`}>
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/shop" className="btn-luxury">
            <span>View All Products</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Editorial Craft ───────────────────────────────────────── */
function CraftSection() {
  const textRef = useReveal()
  const imgRef  = useParallax(0.14)

  return (
    <section className="py-28 lg:py-40 bg-cream-100 dark:bg-obsidian overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">

          {/* Left: big deco + text */}
          <div ref={textRef} className="reveal-left lg:col-span-5 lg:pr-20 relative">
            {/* Decorative number */}
            <div className="deco-num absolute -top-8 -left-8 select-none pointer-events-none">01</div>

            <div className="relative z-10">
              <p className="eyebrow mb-7">Our Philosophy</p>
              <h2 className="font-display text-[clamp(2.8rem,4.5vw,5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0] mb-8">
                Made to be
                <br />
                <em className="italic text-gold-500">kept.</em>
              </h2>

              <p className="font-garamond italic text-lg leading-relaxed text-ink-500 dark:text-ink-300 mb-6">
                Every piece in our collection is chosen because it earns its place — through exceptional materials, honest craft, or an idea that cannot be found elsewhere.
              </p>
              <p className="font-body text-sm font-light text-ink-400 leading-relaxed mb-10">
                We work directly with makers, often visiting studios in person to understand the care behind each object. Nothing is sourced from a catalogue.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { v: '100%', l: 'Authenticated' },
                  { v: '60 day', l: 'Returns' },
                  { v: 'Carbon', l: 'Neutral Shipping' },
                  { v: 'Direct', l: 'From Makers' },
                ].map(({ v, l }) => (
                  <div key={l}
                    className="pl-4 border-l"
                    style={{ borderColor: 'rgba(201,168,76,0.3)' }}>
                    <p className="font-display text-xl font-normal text-ink-800 dark:text-cream-200 mb-0.5">{v}</p>
                    <p className="font-body text-[9px] tracking-[0.28em] uppercase text-ink-400">{l}</p>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-dark">
                <span>Our Story</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right: image */}
          <div className="reveal-right lg:col-span-7 lg:pl-16 relative">
            <div className="parallax-outer aspect-portrait overflow-hidden">
              <div ref={imgRef} className="parallax-inner w-full h-[130%] -mt-[15%]">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=90"
                  alt="Craft"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Decorative border */}
            <div className="absolute -bottom-6 -left-6 w-40 h-40 pointer-events-none"
              style={{ border: '1px solid rgba(201,168,76,0.18)' }}
            />
            {/* Vertical accent */}
            <span className="absolute top-8 -right-5 font-body text-[9px] tracking-[0.3em] uppercase text-gold-600 vertical-rl opacity-60">
              Atelier 2025
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Press bar ─────────────────────────────────────────────── */
function PressBar() {
  const ref = useReveal()
  return (
    <section className="py-16 border-y dark:border-white/5"
      style={{ borderColor: 'rgba(201,168,76,0.12)', background: 'rgba(201,168,76,0.02)' }}>
      <div ref={ref} className="reveal max-w-[1480px] mx-auto px-8 lg:px-16">
        <p className="text-center font-body text-[9px] tracking-[0.3em] uppercase text-ink-300 dark:text-ink-600 mb-8">
          As featured in
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
          {pressLogos.map((name) => (
            <span key={name}
              className="font-tenor text-base text-ink-300 dark:text-ink-600 hover:text-gold-500 dark:hover:text-gold-500 transition-colors duration-400 cursor-none">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials ──────────────────────────────────────────── */
function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useReveal()

  return (
    <section className="py-28 lg:py-40 relative overflow-hidden"
      style={{ background: '#0d0b08' }}>
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      {/* Large decorative quote */}
      <div className="absolute top-16 left-[10%] font-display text-[200px] text-cream-100 opacity-[0.025] select-none leading-none">
        "
      </div>

      <div className="relative z-10 max-w-[1480px] mx-auto px-8 lg:px-16">
        <div ref={ref} className="reveal text-center">
          <p className="eyebrow justify-center mb-12 text-gold-500">Client stories</p>

          {/* Testimonial */}
          <div className="relative min-h-[220px] max-w-4xl mx-auto mb-12">
            {testimonials.map((t, i) => (
              <div key={t.id}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-800 ${
                  active === i ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.25,0.1,0.25,1)' }}>

                <p className="font-garamond text-2xl md:text-3xl italic font-light text-cream-100 leading-relaxed mb-10">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name}
                    className="w-11 h-11 rounded-full object-cover"
                    style={{ border: '1px solid rgba(201,168,76,0.3)' }}
                  />
                  <div className="text-left">
                    <p className="font-tenor text-sm text-cream-200">{t.name}</p>
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-ink-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className="transition-all duration-400"
                style={{
                  width: active === i ? '28px' : '6px',
                  height: '2px',
                  background: active === i ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── More Products ─────────────────────────────────────────── */
function MoreProducts() {
  const ref = useReveal()
  return (
    <section className="py-28 lg:py-36 bg-cream-100 dark:bg-obsidian">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div ref={ref} className="reveal flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="eyebrow mb-4">Complete the picture</p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,4.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0]">
              Also Considered
            </h2>
          </div>
          <Link to="/shop" className="btn-dark self-start md:self-auto">
            <span>Shop All</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {products.slice(4).map((p, i) => (
            <div key={p.id} className={`reveal d${i + 1}`}>
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Full-bleed CTA ────────────────────────────────────────── */
function CtaBanner() {
  const parallaxRef = useParallax(0.18)
  const ref = useReveal()

  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="parallax-outer absolute inset-0">
        <div ref={parallaxRef} className="parallax-inner absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=1600&q=90"
            alt="CTA"
            className="w-full h-full object-cover opacity-40"
            loading="lazy"
          />
        </div>
      </div>
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(10,8,6,0.7) 0%, rgba(10,8,6,0.4) 100%)' }}
      />

      <div ref={ref} className="reveal relative z-10 text-center px-8">
        <p className="eyebrow justify-center text-gold-400 mb-7">The Collection</p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,7rem)] font-normal text-cream-50 leading-[0.95] mb-10">
          Start your Cartify
          <br />
          <em className="italic text-gold-400">journey today.</em>
        </h2>
        <Link to="/shop" className="btn-luxury">
          <span>Shop Now</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </section>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Ticker />
      <FeaturedCollections />
      <NewArrivals />
      <CraftSection />
      <PressBar />
      <Testimonials />
      <MoreProducts />
      <CtaBanner />
    </main>
  )
}
