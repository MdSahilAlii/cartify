import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useReveal, useParallax } from '../hooks/useScrollAnimation'

const team = [
  { name: 'Elena Vasquez',  role: 'Founder & Creative Director', bio: 'Former fashion editor with 15 years sourcing the world\'s most considered objects.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=85' },
  { name: 'James Okafor',   role: 'Head of Curation',            bio: 'Travels to 30+ countries per year to find makers who prioritise craft over speed.',  img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=85' },
  { name: 'Mila Svensson',  role: 'Head of Sustainability',      bio: 'Ensures every supplier meets our ethical sourcing and environmental standards.',     img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=85' },
]

const values = [
  { num: '01', title: 'Provenance Matters', body: 'We know where every piece comes from. Not just the country — the name of the maker and their story.' },
  { num: '02', title: 'No Compromise',       body: 'We turn down 90% of submissions. If a piece doesn\'t earn its place, it doesn\'t get one.' },
  { num: '03', title: 'Honest Materials',    body: 'Leather is leather. Silk is silk. We don\'t dress up synthetics with beautiful copy.' },
  { num: '04', title: 'Slow Commerce',       body: 'We\'d rather have 300 right pieces than 3000 mediocre ones. Quality over catalogue breadth.' },
]

function Hero() {
  const pRef = useParallax(0.22)
  return (
    <section className="relative min-h-[72vh] flex items-end overflow-hidden" style={{ background: '#0a0806' }}>
      <div className="parallax-outer absolute inset-0">
        <div ref={pRef} className="parallax-inner absolute inset-0 scale-110">
          <img src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=1600&q=88"
            alt="About" className="w-full h-full object-cover opacity-30" />
        </div>
      </div>
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, #0a0806 0%, rgba(10,8,6,0.35) 100%)' }} />
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-[1480px] mx-auto px-8 lg:px-16 pb-24 w-full">
        <p className="eyebrow text-gold-400 mb-7">Our Story</p>
        <h1 className="font-display text-[clamp(3rem,9vw,10rem)] font-normal text-cream-50 leading-[0.9] max-w-5xl">
          We believe things should be{' '}
          <em className="italic text-gold-400">made to last.</em>
        </h1>
      </div>
    </section>
  )
}

function Mission() {
  const textRef = useReveal()
  return (
    <section className="py-28 lg:py-40 bg-cream-100 dark:bg-obsidian">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div ref={textRef} className="reveal-left lg:col-span-5 lg:pr-12">
            <p className="eyebrow mb-7">The Mission</p>
            <h2 className="font-display text-[clamp(2.5rem,4.5vw,5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0] mb-8">
              Against the
              <br />
              <em className="italic text-gold-500">disposable.</em>
            </h2>
            <p className="font-garamond italic text-lg leading-relaxed text-ink-500 dark:text-ink-300 mb-6">
              Cartify was founded in 2019 out of frustration with the dominant model of online retail — infinite scroll, endless options, and almost no way to know if anything was actually good.
            </p>
            <p className="font-body text-sm font-light text-ink-400 leading-relaxed mb-6">
              We set out to build a different kind of shop. One where the answer to "is this worth buying?" is always yes — because we've already asked it.
            </p>
            <p className="font-body text-sm font-light text-ink-400 leading-relaxed">
              Every product has been handled, tested, worn, or lived with by our team before it was offered to our customers.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {[
              'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&q=85',
              'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=85',
              'https://images.unsplash.com/photo-1513506003901-1e6a35fd7bfe?w=500&q=85',
              'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&q=85',
            ].map((src, i) => (
              <div key={i}
                className={`reveal-scale d${i + 1} overflow-hidden aspect-square`}
                style={{ marginTop: i % 2 === 1 ? '2rem' : 0 }}>
                <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Values() {
  const headRef = useReveal()
  return (
    <section className="py-24 bg-white dark:bg-obsidian-surface">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div ref={headRef} className="reveal mb-16">
          <p className="eyebrow mb-5">What we stand for</p>
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0]">
            Our Values
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
          {values.map((v, i) => {
            const ref = useReveal()
            return (
              <div key={v.num} ref={ref} className={`reveal d${i + 1} flex gap-7`}>
                <span className="font-garamond italic text-3xl text-gold-500/40 flex-shrink-0 mt-1">{v.num}</span>
                <div>
                  <h3 className="font-display text-2xl font-normal text-ink-800 dark:text-cream-100 mb-3">{v.title}</h3>
                  <p className="font-body text-sm font-light text-ink-400 leading-relaxed">{v.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Team() {
  const headRef = useReveal()
  return (
    <section className="py-28 bg-cream-100 dark:bg-obsidian">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
        <div ref={headRef} className="reveal mb-16">
          <p className="eyebrow mb-5">The People</p>
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0]">
            Behind the Edit
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {team.map((m, i) => {
            const ref = useReveal()
            return (
              <div key={m.name} ref={ref} className={`reveal d${i + 1} group`}>
                <div className="aspect-portrait overflow-hidden mb-6 bg-cream-200 dark:bg-obsidian-raised">
                  <img src={m.img} alt={m.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy" />
                </div>
                <p className="eyebrow mb-2">{m.role}</p>
                <h3 className="font-display text-2xl font-normal text-ink-800 dark:text-cream-100 mb-3 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors duration-400">
                  {m.name}
                </h3>
                <p className="font-body text-sm font-light text-ink-400 leading-relaxed">{m.bio}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  const ctaRef = useReveal()
  return (
    <main>
      <Hero />
      <Mission />
      <Values />
      <Team />
      <section className="py-24 bg-white dark:bg-obsidian-surface text-center">
        <div ref={ctaRef} className="reveal max-w-2xl mx-auto px-8">
          <p className="eyebrow justify-center mb-6">Start Here</p>
          <h2 className="font-display text-[clamp(2rem,4vw,4.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0] mb-8">
            Ready to discover something worth{' '}
            <em className="italic text-gold-500">keeping?</em>
          </h2>
          <Link to="/shop" className="btn-dark">
            <span>Browse the Shop</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>
    </main>
  )
}
