import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar     from './components/Navbar'
import Footer     from './components/Footer'
import CustomCursor from './components/CustomCursor'
import HomePage      from './pages/HomePage'
import ShopPage      from './pages/ShopPage'
import ProductPage   from './pages/ProductPage'
import CartPage      from './pages/CartPage'
import CollectionsPage from './pages/CollectionsPage'
import AboutPage     from './pages/AboutPage'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function RevealObserver() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Small delay so elements are mounted
    const timer = setTimeout(() => {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })

      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
        .forEach(el => obs.observe(el))

      return () => obs.disconnect()
    }, 100)

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}

function Layout() {
  const { pathname } = useLocation()
  const isDark = pathname === '/'

  return (
    <>
      <ScrollTop />
      <RevealObserver />
      {/* Global grain overlay */}
      <div className="grain-overlay fixed pointer-events-none" style={{ zIndex: 9990 }} />
      <Navbar />
      <Routes>
        <Route path="/"             element={<HomePage />} />
        <Route path="/shop"         element={<ShopPage />} />
        <Route path="/product/:id"  element={<ProductPage />} />
        <Route path="/cart"         element={<CartPage />} />
        <Route path="/collections"  element={<CollectionsPage />} />
        <Route path="/about"        element={<AboutPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter>
          {/* Custom cursor elements (rendered in DOM, controlled by JS) */}
          <div id="cursor-dot"  className="hidden md:block" />
          <div id="cursor-ring" className="hidden md:block" />
          <CustomCursor />
          <Layout />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: { background: 'transparent', boxShadow: 'none', padding: 0, margin: 0 },
            }}
          />
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  )
}
