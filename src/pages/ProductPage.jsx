import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Heart, Star, Shield, Truck, RotateCcw, Plus, Minus } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { useReveal } from '../hooks/useScrollAnimation'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product  = products.find(p => p.id === Number(id))
  const { dispatch } = useCart()
  const [qty, setQty]         = useState(1)
  const [wished, setWished]   = useState(false)
  const [detOpen, setDetOpen] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const relRef = useReveal()

  if (!product) return (
    <main className="min-h-screen flex items-center justify-center bg-cream-100 dark:bg-obsidian pt-28">
      <div className="text-center">
        <p className="font-display text-4xl italic text-ink-300 mb-8">Product not found</p>
        <Link to="/shop" className="btn-dark"><span>Back to Shop</span></Link>
      </div>
    </main>
  )

  const images  = [product.image, product.hoverImage].filter(Boolean)
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4)

  const addToCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_ITEM', payload: product })
    toast.custom(
      <div className="toast-luxury">
        <ShoppingBag size={13} style={{ color: '#c9a84c' }} />
        <span>{qty > 1 ? `${qty}× ` : ''}{product.name} added to bag</span>
      </div>,
      { duration: 2400 }
    )
  }

  return (
    <main className="min-h-screen bg-cream-100 dark:bg-obsidian pt-24">

      {/* Back */}
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 pt-10 pb-4">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-3 font-body text-[10px] tracking-[0.25em] uppercase text-ink-400 hover:text-gold-500 transition-colors duration-300">
          <ArrowLeft size={13} />
          Back
        </button>
      </div>

      {/* Main */}
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Images ──────────────────────────────── */}
          <div className="lg:col-span-7 flex gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex flex-col gap-3 w-16 flex-shrink-0">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className="w-16 h-20 overflow-hidden transition-all duration-300"
                    style={{
                      border: activeImg === i ? '1px solid #c9a84c' : '1px solid transparent',
                      opacity: activeImg === i ? 1 : 0.5,
                    }}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1 aspect-portrait overflow-hidden relative bg-cream-200 dark:bg-obsidian-raised">
              <img
                src={images[activeImg] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-700"
              />
              {product.badge && (
                <span className={`absolute top-5 left-5 font-body text-[9px] tracking-[0.28em] uppercase px-3 py-1.5 ${
                  product.badge === 'Sale'
                    ? 'bg-ink-950 text-gold-400'
                    : product.badge === 'Limited'
                    ? 'bg-gold-500 text-ink-950'
                    : 'bg-cream-100/90 text-ink-800'
                }`}>{product.badge}</span>
              )}
            </div>
          </div>

          {/* ── Info ───────────────────────────────── */}
          <div className="lg:col-span-5 lg:pt-4 flex flex-col">
            <p className="eyebrow mb-4">{product.category}</p>
            <h1 className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-normal text-ink-800 dark:text-cream-100 leading-[1.0] mb-5">
              {product.name}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11}
                    className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-ink-200 fill-current'}
                  />
                ))}
              </div>
              <span className="font-body text-[11px] text-ink-400">{product.rating} · {product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-8 pb-8"
              style={{ borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
              <span className="font-garamond text-4xl text-ink-800 dark:text-cream-100">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span className="font-body text-xl text-ink-300 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                  <span className="font-body text-[10px] tracking-wider text-gold-600 dark:text-gold-400">
                    Save ${(product.originalPrice - product.price).toLocaleString()}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="font-garamond italic text-lg leading-relaxed text-ink-500 dark:text-ink-300 mb-8">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors && (
              <div className="mb-7">
                <p className="font-body text-[9px] tracking-[0.28em] uppercase text-ink-400 mb-3">Colourway</p>
                <div className="flex gap-2.5">
                  {product.colors.map((c, i) => (
                    <button key={i}
                      className="w-6 h-6 rounded-full hover:scale-125 transition-transform duration-300"
                      style={{ backgroundColor: c, border: '1px solid rgba(0,0,0,0.08)' }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-6 mb-7">
              <p className="font-body text-[9px] tracking-[0.28em] uppercase text-ink-400">Quantity</p>
              <div className="flex items-center"
                style={{ border: '1px solid rgba(201,168,76,0.25)' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-ink-400 hover:text-gold-500 transition-colors">
                  <Minus size={13} />
                </button>
                <span className="w-10 text-center font-garamond text-xl text-ink-800 dark:text-cream-100">
                  {qty}
                </span>
                <button onClick={() => setQty(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-ink-400 hover:text-gold-500 transition-colors">
                  <Plus size={13} />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mb-10">
              <button onClick={addToCart} className="btn-dark flex-1 justify-center">
                <span>Add to Bag</span>
                <ShoppingBag size={13} />
              </button>
              <button onClick={() => setWished(w => !w)}
                className="w-12 h-12 flex items-center justify-center transition-all duration-300"
                style={{
                  border: `1px solid ${wished ? '#c9a84c' : 'rgba(201,168,76,0.2)'}`,
                  color: wished ? '#c9a84c' : '#a89d90',
                }}>
                <Heart size={15} strokeWidth={1.5} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Details accordion */}
            <div style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
              <button onClick={() => setDetOpen(o => !o)}
                className="w-full flex items-center justify-between py-5">
                <span className="font-body text-[10px] tracking-[0.25em] uppercase text-ink-600 dark:text-ink-300">
                  Product Details
                </span>
                <span className={`text-gold-500 transition-transform duration-300 ${detOpen ? 'rotate-45' : ''}`}>
                  <Plus size={14} />
                </span>
              </button>

              <div className={`overflow-hidden transition-all duration-600 ${detOpen ? 'max-h-64 pb-6' : 'max-h-0'}`}>
                <ul className="space-y-3">
                  {product.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="w-4 h-px mt-2.5 flex-shrink-0"
                        style={{ background: 'linear-gradient(90deg, transparent, #c9a84c)' }}
                      />
                      <span className="font-body text-sm font-light text-ink-500 dark:text-ink-400">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 pt-6"
              style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
              {[
                { Icon: Shield, l: 'Authenticated' },
                { Icon: Truck,  l: 'Free Delivery' },
                { Icon: RotateCcw, l: '60-day Return' },
              ].map(({ Icon, l }) => (
                <div key={l} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={15} strokeWidth={1.5} className="text-gold-500" />
                  <span className="font-body text-[9px] tracking-[0.2em] uppercase text-ink-400">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-white dark:bg-obsidian-surface py-24">
          <div className="max-w-[1480px] mx-auto px-8 lg:px-16">
            <div ref={relRef} className="reveal mb-12">
              <p className="eyebrow mb-3">Continue browsing</p>
              <h2 className="font-display text-3xl font-normal text-ink-800 dark:text-cream-100">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-10">
              {related.map((p, i) => (
                <div key={p.id} className={`reveal d${i + 1}`}>
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
