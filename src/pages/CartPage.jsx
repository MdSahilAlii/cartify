import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ArrowRight, ShoppingBag, Minus, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useReveal } from '../hooks/useScrollAnimation'

export default function CartPage() {
  const { items, dispatch, totalItems, totalPrice } = useCart()
  const headRef = useReveal()

  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })
  const remove    = (id)      => dispatch({ type: 'REMOVE_ITEM', payload: id })

  if (items.length === 0) return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-cream-100 dark:bg-obsidian pt-24 px-8">
      <ShoppingBag size={44} strokeWidth={1} className="text-ink-200 dark:text-ink-700 mb-8" />
      <h1 className="font-display text-5xl font-normal italic text-ink-600 dark:text-ink-400 mb-4">
        Your bag is empty
      </h1>
      <p className="font-garamond italic text-ink-400 mb-10 text-center text-lg max-w-sm">
        You haven't added anything yet. Let us help you find something beautiful.
      </p>
      <Link to="/shop" className="btn-dark">
        <span>Browse the Shop</span>
        <ArrowRight size={12} />
      </Link>
    </main>
  )

  return (
    <main className="min-h-screen bg-cream-100 dark:bg-obsidian pt-28">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-16 py-14">

        {/* Header */}
        <div ref={headRef} className="reveal flex items-end justify-between mb-16">
          <div>
            <p className="eyebrow mb-4">Review</p>
            <h1 className="font-display text-[clamp(2.8rem,6vw,6rem)] font-normal text-ink-800 dark:text-cream-100 leading-[0.95]">
              Your Bag
            </h1>
          </div>
          <Link to="/shop"
            className="hidden md:flex items-center gap-3 font-body text-[10px] tracking-[0.25em] uppercase text-ink-400 hover:text-gold-500 transition-colors duration-300">
            ← Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Items */}
          <div className="lg:col-span-7 divide-y"
            style={{ borderColor: 'rgba(201,168,76,0.12)' }}>
            {items.map((item, idx) => (
              <div key={item.id}
                className={`reveal d${(idx % 3) + 1} flex gap-6 py-10 group`}>

                <Link to={`/product/${item.id}`}
                  className="flex-shrink-0 w-28 h-36 md:w-36 md:h-44 overflow-hidden bg-cream-200 dark:bg-obsidian-raised">
                  <img src={item.image} alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-body text-[9px] tracking-[0.28em] uppercase text-gold-600 mb-2">
                      {item.category}
                    </p>
                    <Link to={`/product/${item.id}`}
                      className="font-display text-2xl font-normal text-ink-800 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-400 transition-colors block mb-1">
                      {item.name}
                    </Link>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Qty */}
                    <div className="flex items-center"
                      style={{ border: '1px solid rgba(201,168,76,0.2)' }}>
                      <button onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-ink-400 hover:text-gold-500 transition-colors">
                        <Minus size={11} />
                      </button>
                      <span className="w-9 text-center font-garamond text-lg text-ink-800 dark:text-cream-100">
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-ink-400 hover:text-gold-500 transition-colors">
                        <Plus size={11} />
                      </button>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="font-garamond text-2xl text-ink-800 dark:text-cream-100">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button onClick={() => remove(item.id)}
                        className="text-ink-200 hover:text-red-400 dark:text-ink-700 dark:hover:text-red-400 transition-colors duration-300">
                        <Trash2 size={13} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 p-8 bg-white dark:bg-obsidian-surface"
              style={{ border: '1px solid rgba(201,168,76,0.1)' }}>

              <h2 className="font-display text-2xl font-normal text-ink-800 dark:text-cream-100 mb-8 pb-6"
                style={{ borderBottom: '1px solid rgba(201,168,76,0.12)' }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                {[
                  { label: `Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'})`, value: `$${totalPrice.toLocaleString()}` },
                  { label: 'Shipping', value: 'Complimentary' },
                  { label: 'Estimated Tax (8%)', value: `$${(totalPrice * 0.08).toFixed(2)}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="font-body text-sm font-light text-ink-400">{label}</span>
                    <span className={`font-body text-sm ${value === 'Complimentary' ? 'text-gold-600 dark:text-gold-400 tracking-wide text-[10px] uppercase' : 'text-ink-500 dark:text-ink-300'}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between py-5 mb-8"
                style={{ borderTop: '1px solid rgba(201,168,76,0.12)' }}>
                <span className="font-tenor text-ink-800 dark:text-cream-100">Total</span>
                <span className="font-garamond text-3xl text-ink-800 dark:text-cream-100">
                  ${(totalPrice * 1.08).toFixed(2)}
                </span>
              </div>

              {/* Promo */}
              <div className="flex items-end gap-3 mb-7">
                <div className="flex-1">
                  <input type="text" placeholder="Promo code" className="input-luxury" />
                </div>
                <button className="btn-luxury py-2.5 px-5 flex-shrink-0 text-[9px]">
                  <span>Apply</span>
                </button>
              </div>

              <button className="btn-dark w-full justify-center">
                <span>Proceed to Checkout</span>
                <ArrowRight size={12} />
              </button>

              <div className="flex items-center justify-center gap-5 mt-5">
                {['Visa', 'Mastercard', 'Amex', 'PayPal'].map(m => (
                  <span key={m} className="font-body text-[9px] tracking-[0.15em] uppercase text-ink-300 dark:text-ink-600">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
