import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function ProductCard({ product, index = 0, large = false }) {
  const [hovered, setHovered] = useState(false)
  const [wished, setWished] = useState(false)
  const { dispatch } = useCart()

  const addToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch({ type: 'ADD_ITEM', payload: product })
    toast.custom(
      <div className="toast-luxury">
        <ShoppingBag size={13} style={{ color: '#c9a84c' }} />
        <span>{product.name} added to cart</span>
      </div>,
      { duration: 2200 }
    )
  }

  const toggleWish = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setWished(w => !w)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card block group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image ─────────────────────────────────────── */}
      <div className={`product-img-wrap ${large ? 'aspect-tall' : 'aspect-portrait'} bg-cream-200 dark:bg-obsidian-raised`}>
        <img
          src={hovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-4 left-4 z-10 font-body text-[9px] tracking-[0.28em] uppercase px-3 py-1.5 ${
            product.badge === 'Sale'
              ? 'bg-ink-950 text-gold-400'
              : product.badge === 'Limited'
              ? 'bg-gold-500 text-ink-950'
              : 'bg-cream-100/90 dark:bg-obsidian-raised/90 text-ink-800 dark:text-cream-200'
          }`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={toggleWish}
          className={`absolute top-4 right-4 z-10 p-2 transition-all duration-500 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          } ${wished ? 'text-gold-500' : 'text-cream-100'}`}
        >
          <Heart size={15} strokeWidth={1.5} fill={wished ? 'currentColor' : 'none'} />
        </button>

        {/* Add to cart overlay */}
        <div className={`absolute inset-x-0 bottom-0 z-10 transition-all duration-600 ${
          hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}>
          <button
            onClick={addToCart}
            className="w-full bg-ink-950/92 dark:bg-cream-100/92 backdrop-blur-sm text-cream-100 dark:text-ink-950 py-4 font-body text-[10px] tracking-[0.28em] uppercase flex items-center justify-center gap-3 hover:bg-gold-500 hover:text-ink-950 dark:hover:bg-gold-500 dark:hover:text-ink-950 transition-colors duration-400"
          >
            <ShoppingBag size={12} />
            Add to Cart
          </button>
        </div>

        {/* Gradient on hover */}
        <div className={`absolute inset-0 bg-gradient-to-t from-ink-950/30 to-transparent transition-opacity duration-700 ${hovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* ── Info ──────────────────────────────────────── */}
      <div className="pt-5 pb-2">
        <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold-600 dark:text-gold-500 mb-2">
          {product.category}
        </p>

        <h3 className={`font-display font-normal leading-tight mb-3 text-ink-800 dark:text-cream-200 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors duration-400 ${large ? 'text-2xl' : 'text-xl'}`}>
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10}
                className={i < Math.floor(product.rating)
                  ? 'text-gold-500 fill-gold-500'
                  : 'text-ink-200 dark:text-ink-700 fill-current'}
              />
            ))}
          </div>
          <span className="font-body text-[10px] text-ink-400 dark:text-ink-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-3">
          <span className="font-garamond text-xl text-ink-800 dark:text-cream-200">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm text-ink-300 dark:text-ink-500 line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Color dots */}
        {product.colors && (
          <div className="flex items-center gap-2 mt-3">
            {product.colors.map((c, i) => (
              <span key={i}
                style={{ backgroundColor: c }}
                className="w-2.5 h-2.5 rounded-full border border-ink-100/40 dark:border-white/10 hover:scale-150 transition-transform duration-300 cursor-none"
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
