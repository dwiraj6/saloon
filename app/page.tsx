'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, Phone, MessageCircle, ChevronUp } from 'lucide-react'
import HomePage from './sections/HomePage'
import ServicesPage from './sections/ServicesPage'
import BookingPage from './sections/BookingPage'
import { GalleryPage, AboutPage, ContactPage } from './sections/GalleryAboutContact'

const THEME_VARS = {
  '--background': '30 8% 6%',
  '--foreground': '30 10% 90%',
  '--card': '30 6% 9%',
  '--card-foreground': '30 10% 90%',
  '--primary': '40 50% 55%',
  '--primary-foreground': '30 8% 6%',
  '--secondary': '30 5% 14%',
  '--secondary-foreground': '30 10% 85%',
  '--accent': '40 60% 60%',
  '--accent-foreground': '30 8% 6%',
  '--muted': '30 5% 18%',
  '--muted-foreground': '30 8% 55%',
  '--border': '30 6% 20%',
  '--input': '30 5% 25%',
  '--ring': '40 50% 55%',
  '--destructive': '0 50% 50%',
  '--radius': '0rem',
} as React.CSSProperties

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'booking', label: 'Booking' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// ==================== GLOBAL KEYFRAMES ====================
const GLOBAL_STYLES = `
@keyframes loaderLogoIn {
  0% { opacity: 0; filter: blur(20px); transform: scale(0.8); }
  100% { opacity: 1; filter: blur(0px); transform: scale(1); }
}
@keyframes loaderLineExpand {
  0% { width: 0; }
  50% { width: 60%; }
  100% { width: 100%; }
}
@keyframes loaderTextIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes loaderFadeOut {
  0% { opacity: 1; }
  100% { opacity: 0; visibility: hidden; }
}
@keyframes navSlideDown {
  0% { opacity: 0; transform: translateY(-100%); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes cursorPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.15); }
}
html {
  scroll-behavior: smooth;
}
html, body {
  cursor: none !important;
}
@media (max-width: 768px) {
  html, body { cursor: auto !important; }
}
a, button, [role="button"], input, select, textarea, label {
  cursor: none !important;
}
@media (max-width: 768px) {
  a, button, [role="button"], input, select, textarea, label { cursor: auto !important; }
}
`

// ==================== ERROR BOUNDARY ====================
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground text-sm">Try again</button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ==================== PREMIUM LOADER ====================
function PageLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0) // 0=logo, 1=line, 2=text, 3=fadeout

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 200)
    const t2 = setTimeout(() => setPhase(2), 600)
    const t3 = setTimeout(() => setPhase(3), 1200)
    const t4 = setTimeout(onDone, 1800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [onDone])

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[hsl(30,8%,4%)] flex flex-col items-center justify-center gap-8"
      style={{
        animation: phase >= 3 ? 'loaderFadeOut 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards' : 'none',
      }}
    >
      {/* Logo */}
      <h1
        className="font-serif text-4xl md:text-5xl tracking-wide"
        style={{
          fontWeight: 300,
          color: 'hsl(30,10%,92%)',
          animation: phase >= 0 ? 'loaderLogoIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards' : 'none',
          opacity: 0,
        }}
      >
        NOIR <span className="text-[hsl(40,50%,55%)]">&</span> BLOOM
      </h1>

      {/* Gold line */}
      <div className="w-48 h-px bg-[hsl(30,6%,16%)] relative overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-[hsl(40,50%,55%)]"
          style={{
            animation: phase >= 1 ? 'loaderLineExpand 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards' : 'none',
            width: 0,
          }}
        />
      </div>

      {/* Text */}
      <p
        className="text-[hsl(30,8%,45%)] text-[10px] uppercase tracking-[0.3em] font-sans"
        style={{
          animation: phase >= 2 ? 'loaderTextIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards' : 'none',
          opacity: 0,
        }}
      >
        Crafting your experience...
      </p>
    </div>
  )
}

// ==================== CUSTOM CURSOR ====================
function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    // Only show on desktop
    if (typeof window === 'undefined' || window.innerWidth < 768) return

    let mouseX = 0, mouseY = 0
    let outerX = 0, outerY = 0

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (innerRef.current) {
        innerRef.current.style.left = `${mouseX}px`
        innerRef.current.style.top = `${mouseY}px`
      }
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], input, select, textarea, label, [data-cursor-hover]')) {
        setHovering(true)
      }
    }

    const handleOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], input, select, textarea, label, [data-cursor-hover]')) {
        setHovering(false)
      }
    }

    // Smooth follow for outer ring
    let raf: number
    const tick = () => {
      outerX += (mouseX - outerX) * 0.12
      outerY += (mouseY - outerY) * 0.12
      if (outerRef.current) {
        outerRef.current.style.left = `${outerX}px`
        outerRef.current.style.top = `${outerY}px`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Hide on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <>
      {/* Outer ring — slow follow */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block"
        style={{
          width: hovering ? '48px' : '32px',
          height: hovering ? '48px' : '32px',
          transform: 'translate(-50%, -50%)',
          border: hovering ? '1.5px solid hsl(40,50%,55%)' : '1px solid hsl(40,50%,55%,0.4)',
          borderRadius: '50%',
          transition: 'width 0.3s ease, height 0.3s ease, border 0.3s ease',
          mixBlendMode: 'difference',
        }}
      />
      {/* Inner dot — instant follow */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block"
        style={{
          width: hovering ? '6px' : '4px',
          height: hovering ? '6px' : '4px',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'hsl(40,50%,55%)',
          borderRadius: '50%',
          transition: 'width 0.2s ease, height 0.2s ease',
        }}
      />
    </>
  )
}

// ==================== NAVBAR ====================
function Navbar({ currentPage, onNavigate, visible }: { currentPage: string; onNavigate: (page: string) => void; visible: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-[hsl(30,8%,5%)]/95 backdrop-blur-xl border-b border-[hsl(30,6%,18%)]' : 'bg-transparent'}`}
        style={{
          animation: visible ? 'navSlideDown 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1.8s both' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <button onClick={() => onNavigate('home')} className="font-serif text-xl tracking-wide" style={{ fontWeight: 300 }}>
            NOIR <span className="text-[hsl(40,50%,55%)]">&</span> BLOOM
          </button>
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative text-[10px] uppercase tracking-[0.2em] font-sans transition-colors duration-300 pb-1 ${currentPage === link.id ? 'text-[hsl(40,50%,55%)]' : 'text-[hsl(30,8%,50%)] hover:text-[hsl(30,10%,85%)]'}`}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-[hsl(40,50%,55%)]" />
                )}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-5">
            <a href="tel:+918045678901" className="flex items-center gap-2 text-[hsl(30,8%,50%)] hover:text-[hsl(30,10%,85%)] transition-colors text-[10px] font-sans tracking-wider">
              <Phone className="w-3 h-3" /> +91 80 4567 8901
            </a>
            <Button
              onClick={() => onNavigate('booking')}
              className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none px-7 py-2.5 transition-all duration-500 hover:shadow-[0_0_25px_hsl(40,50%,55%,0.25)] hover:scale-105"
            >
              Book Now
            </Button>
          </div>
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-foreground">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[hsl(30,8%,4%)]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-10">
          <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6 text-foreground">
            <X className="w-6 h-6" />
          </button>
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.id}
              onClick={() => { onNavigate(link.id); setMobileOpen(false) }}
              className={`font-serif text-3xl tracking-wide transition-all duration-300 ${currentPage === link.id ? 'text-[hsl(40,50%,55%)]' : 'text-foreground hover:text-[hsl(40,50%,55%)]'}`}
              style={{
                fontWeight: 300,
                animation: `fadeSlideUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.06}s both`,
              }}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => { onNavigate('booking'); setMobileOpen(false) }}
            className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-xs font-sans rounded-none px-10 py-3.5 mt-4"
          >
            Book Now
          </Button>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </>
  )
}

// ==================== FOOTER ====================
function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <footer className="bg-[hsl(30,6%,5%)] border-t border-[hsl(30,6%,14%)] py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
        <div className="space-y-5">
          <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 300 }}>NOIR <span className="text-[hsl(40,50%,55%)]">&</span> BLOOM</h3>
          <p className="text-[hsl(30,8%,45%)] text-xs font-sans" style={{ lineHeight: 1.9 }}>Where artistry meets elegance. A luxury salon experience in the heart of Bengaluru.</p>
          <div className="w-12 h-px bg-[hsl(40,50%,55%)]/30" />
        </div>
        <div className="space-y-5">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans text-[hsl(40,50%,55%)]">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => onNavigate(link.id)} className="text-left text-[hsl(30,8%,45%)] hover:text-[hsl(30,10%,85%)] text-xs font-sans transition-colors duration-300 tracking-wider">{link.label}</button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans text-[hsl(40,50%,55%)]">Services</h4>
          <div className="flex flex-col gap-3">
            {['Haircuts & Styling', 'Color & Highlights', 'Skin Treatments', 'Bridal Packages', 'Nail Art', 'Wellness'].map(s => (
              <button key={s} onClick={() => onNavigate('services')} className="text-left text-[hsl(30,8%,45%)] hover:text-[hsl(30,10%,85%)] text-xs font-sans transition-colors duration-300 tracking-wider">{s}</button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans text-[hsl(40,50%,55%)]">Contact</h4>
          <p className="text-[hsl(30,8%,45%)] text-xs font-sans tracking-wider" style={{ lineHeight: 1.9 }}>42, MG Road, Bengaluru<br />Karnataka 560001</p>
          <p className="text-[hsl(30,8%,45%)] text-xs font-sans tracking-wider">+91 80 4567 8901</p>
          <p className="text-[hsl(30,8%,45%)] text-xs font-sans tracking-wider">hello@noirbloom.in</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-[hsl(30,6%,14%)] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[hsl(30,6%,25%)] text-[10px] font-sans tracking-wider">2024 Noir & Bloom. All rights reserved.</p>
        <div className="flex gap-8">
          <span className="text-[hsl(30,6%,25%)] text-[10px] font-sans tracking-wider hover:text-[hsl(30,8%,45%)] transition-colors cursor-pointer">Privacy Policy</span>
          <span className="text-[hsl(30,6%,25%)] text-[10px] font-sans tracking-wider hover:text-[hsl(30,8%,45%)] transition-colors cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  )
}

// ==================== MAIN PAGE ====================
export default function Page() {
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  const [preSelectedService, setPreSelectedService] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavigate = useCallback((page: string, service?: string) => {
    setCurrentPage(page)
    if (service) setPreSelectedService(service)
    else setPreSelectedService('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleFinishLoad = useCallback(() => setLoading(false), [])

  return (
    <ErrorBoundary>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLES }} />
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground">
        {loading && <PageLoader onDone={handleFinishLoad} />}

        <CustomCursor />

        <Navbar currentPage={currentPage} onNavigate={handleNavigate} visible={!loading} />

        <main>
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
          {currentPage === 'booking' && <BookingPage onNavigate={handleNavigate} preSelectedService={preSelectedService} />}
          {currentPage === 'gallery' && <GalleryPage onNavigate={handleNavigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/918045678901"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-green-600 hover:bg-green-500 flex items-center justify-center shadow-lg shadow-green-600/20 transition-all duration-300 hover:scale-110 hover:shadow-green-500/30"
        >
          <MessageCircle className="w-5 h-5 text-white" />
        </a>

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-[hsl(30,5%,10%)] border border-[hsl(30,6%,18%)] hover:border-[hsl(40,50%,55%)]/40 flex items-center justify-center transition-all duration-500 hover:bg-[hsl(30,5%,14%)] hover:shadow-[0_0_20px_hsl(40,50%,55%,0.1)] ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        >
          <ChevronUp className="w-5 h-5 text-[hsl(40,50%,55%)]" />
        </button>
      </div>
    </ErrorBoundary>
  )
}
