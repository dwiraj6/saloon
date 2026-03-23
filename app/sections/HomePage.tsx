'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Star, ChevronLeft, ChevronRight, ArrowRight, Sparkles, Award, Heart, Scissors, Droplets } from 'lucide-react'

// ==================== DATA ====================
const FEATURES = [
  { icon: Sparkles, title: 'Premium Products', desc: 'We use only the finest international salon-grade products for every treatment.' },
  { icon: Award, title: 'Expert Stylists', desc: 'Our team of certified professionals brings decades of combined experience.' },
  { icon: Heart, title: 'Personalized Care', desc: 'Every visit is tailored to your unique style, preferences, and lifestyle.' },
]

const SERVICES_PREVIEW = [
  { name: 'Signature Haircut', category: 'Hair', price: '1,500', icon: Scissors },
  { name: 'Luxury Facial', category: 'Skin', price: '3,500', icon: Droplets },
  { name: 'Bridal Package', category: 'Bridal', price: '25,000', icon: Sparkles },
  { name: 'Gel Manicure', category: 'Nails', price: '1,200', icon: Star },
  { name: 'Hair Spa Treatment', category: 'Wellness', price: '2,800', icon: Heart },
  { name: 'Balayage Color', category: 'Hair', price: '8,000', icon: Award },
]

const TESTIMONIALS = [
  { name: 'Priya Sharma', text: 'Absolutely transformative experience. The attention to detail is unmatched in Bengaluru. My hair has never looked better.', rating: 5 },
  { name: 'Ananya Reddy', text: 'The bridal package was everything I dreamed of. Meera understood my vision perfectly and made me feel like a queen.', rating: 5 },
  { name: 'Kavitha Nair', text: 'I have been coming here for two years and the consistency is remarkable. Every visit feels like a luxury retreat.', rating: 5 },
  { name: 'Deepa Menon', text: 'The skin treatments are phenomenal. My complexion has completely transformed since I started visiting Noir and Bloom.', rating: 5 },
  { name: 'Ritu Agarwal', text: 'From the moment you walk in, you feel special. The ambiance, the service, the results — everything is perfection.', rating: 5 },
]

const INSTA_TILES = [
  { img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80', label: 'Balayage Art' },
  { img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', label: 'Bridal Glam' },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', label: 'Nail Art' },
  { img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80', label: 'Skin Glow' },
  { img: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80', label: 'Studio Vibes' },
  { img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', label: 'Hair Goals' },
]

const HERO_LINES = ['CRAFTING', 'CONFIDENCE', 'IN EVERY', 'STRAND']
const MARQUEE_ITEMS = ['Haircuts', 'Color', 'Facials', 'Bridal', 'Nails', 'Spa', 'Wellness', 'Styling', 'Balayage', 'Keratin']

// ==================== SCROLL REVEAL HOOK ====================
function useScrollReveal() {
  const [visible, setVisible] = useState<Set<string>>(new Set())
  const refs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(prev => new Set(prev).add(entry.target.id))
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    Object.values(refs.current).forEach(ref => {
      if (ref) observer.observe(ref)
    })
    return () => observer.disconnect()
  }, [])

  const setRef = (id: string) => (el: HTMLDivElement | null) => {
    refs.current[id] = el
  }

  return { visible, setRef }
}

// ==================== ANIMATED CSS KEYFRAMES ====================
const KEYFRAMES_STYLE = `
@keyframes heroZoom {
  0% { transform: scale(1); }
  100% { transform: scale(1.12); }
}
@keyframes maskReveal {
  0% { clip-path: inset(0 100% 0 0); opacity: 0; }
  100% { clip-path: inset(0 0% 0 0); opacity: 1; }
}
@keyframes goldLineExpand {
  0% { width: 0; }
  100% { width: 100%; }
}
@keyframes fadeSlideUp {
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes fadeScaleIn {
  0% { opacity: 0; transform: scale(0.92); filter: blur(8px); }
  100% { opacity: 1; transform: scale(1); filter: blur(0); }
}
@keyframes scrollPulse {
  0%, 100% { opacity: 0.3; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(8px); }
}
@keyframes floatBadge {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-8px) rotate(1deg); }
}
@keyframes shimmerGold {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes grainShift {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-5%, -10%); }
  20% { transform: translate(-15%, 5%); }
  30% { transform: translate(7%, -25%); }
  40% { transform: translate(-5%, 25%); }
  50% { transform: translate(-15%, 10%); }
  60% { transform: translate(15%, 0%); }
  70% { transform: translate(0%, 15%); }
  80% { transform: translate(3%, 35%); }
  90% { transform: translate(-10%, 10%); }
}
`

interface HomePageProps {
  onNavigate: (page: string) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [heroReady, setHeroReady] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)
  const { visible, setRef } = useScrollReveal()

  // Hero entrance delay
  useEffect(() => {
    const timer = setTimeout(() => setHeroReady(true), 300)
    return () => clearTimeout(timer)
  }, [])

  // Testimonial auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % TESTIMONIALS.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  // Mouse parallax for hero
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setMousePos({ x, y })
  }, [])

  const sectionAnim = (id: string, delay = 0) => ({
    style: {
      opacity: visible.has(id) ? 1 : 0,
      transform: visible.has(id) ? 'translateY(0) scale(1)' : 'translateY(60px) scale(0.97)',
      filter: visible.has(id) ? 'blur(0px)' : 'blur(4px)',
      transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
    }
  })

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: KEYFRAMES_STYLE }} />

      {/* ==================== CINEMATIC HERO ==================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background with slow zoom */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 40%, hsl(40,50%,55%,0.06) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, hsl(40,60%,60%,0.04) 0%, transparent 50%), linear-gradient(180deg, hsl(30,8%,4%) 0%, hsl(30,8%,7%) 50%, hsl(30,8%,5%) 100%)',
            animation: 'heroZoom 20s ease-in-out infinite alternate',
            transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)`,
          }}
        />

        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 512 512\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
            animation: 'grainShift 8s steps(10) infinite',
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Parallax floating elements */}
        <div
          className="absolute top-20 right-20 w-64 h-64 border border-[hsl(40,50%,55%)]/8 pointer-events-none"
          style={{
            transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px) rotate(12deg)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
        <div
          className="absolute bottom-32 left-16 w-40 h-40 border border-[hsl(40,50%,55%)]/6 pointer-events-none"
          style={{
            transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px) rotate(-8deg)`,
            transition: 'transform 0.3s ease-out',
          }}
        />

        {/* Floating "Est. 2019" badge */}
        <div
          className="absolute top-32 right-12 md:right-32 z-10 pointer-events-none"
          style={{
            animation: heroReady ? 'floatBadge 6s ease-in-out infinite' : 'none',
            opacity: heroReady ? 1 : 0,
            transition: 'opacity 1s ease 2s',
          }}
        >
          <div className="bg-[hsl(30,8%,6%)]/60 backdrop-blur-md border border-[hsl(40,50%,55%)]/25 px-5 py-3">
            <p className="text-[hsl(40,50%,55%)] text-[10px] tracking-[0.3em] uppercase font-sans">Est. 2019</p>
          </div>
        </div>

        {/* Hero content — center-aligned editorial */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-5xl">
          {/* Pre-heading */}
          <p
            className="uppercase tracking-[0.35em] text-[hsl(40,50%,55%)] text-[10px] md:text-xs font-sans mb-8"
            style={{
              animation: heroReady ? 'fadeSlideUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both' : 'none',
            }}
          >
            Luxury Salon Experience in Bengaluru
          </p>

          {/* Main heading — line-by-line mask reveal */}
          <div className="space-y-0 mb-8">
            {HERO_LINES.map((line, i) => (
              <h1
                key={i}
                className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.9]"
                style={{
                  fontWeight: i === 3 ? 300 : 300,
                  color: i === 3 ? 'hsl(40,50%,55%)' : 'hsl(30,10%,92%)',
                  letterSpacing: '-0.02em',
                  animation: heroReady ? `maskReveal 1s cubic-bezier(0.22, 1, 0.36, 1) ${0.4 + i * 0.15}s both` : 'none',
                }}
              >
                {line}
              </h1>
            ))}
          </div>

          {/* Gold line separator */}
          <div className="w-32 h-px bg-[hsl(30,6%,20%)] relative mx-auto mb-8 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[hsl(40,50%,55%)]"
              style={{
                animation: heroReady ? 'goldLineExpand 1.2s cubic-bezier(0.22, 1, 0.36, 1) 1.2s both' : 'none',
              }}
            />
          </div>

          {/* Subtext */}
          <p
            className="text-[hsl(30,8%,60%)] max-w-lg font-sans text-sm md:text-base tracking-wide"
            style={{
              lineHeight: 1.8,
              animation: heroReady ? 'fadeSlideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1.4s both' : 'none',
            }}
          >
            Where artistry meets elegance. A sanctuary of beauty crafted for the discerning soul.
          </p>

          {/* CTA Buttons with shimmer */}
          <div
            className="flex gap-4 flex-wrap justify-center mt-10"
            style={{
              animation: heroReady ? 'fadeSlideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1.7s both' : 'none',
            }}
          >
            <Button
              onClick={() => onNavigate('booking')}
              className="relative overflow-hidden bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] px-10 py-4 uppercase tracking-[0.2em] text-xs font-sans rounded-none transition-all duration-500 hover:shadow-[0_0_30px_hsl(40,50%,55%,0.3)] hover:scale-105"
              style={{
                backgroundImage: 'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.15) 50%, transparent 80%)',
                backgroundSize: '200% 100%',
                animation: 'shimmerGold 3s linear infinite',
              }}
            >
              Book Appointment
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate('services')}
              className="border-[hsl(40,50%,55%)]/30 text-[hsl(30,10%,90%)] hover:bg-[hsl(40,50%,55%)]/10 hover:border-[hsl(40,50%,55%)]/60 px-10 py-4 uppercase tracking-[0.2em] text-xs font-sans rounded-none transition-all duration-500 hover:scale-105"
            >
              Explore Services
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{
            animation: heroReady ? 'fadeSlideUp 0.8s ease 2.2s both' : 'none',
          }}
        >
          <span className="text-[hsl(30,8%,45%)] text-[9px] uppercase tracking-[0.3em] font-sans">Scroll</span>
          <div className="w-px h-8 bg-[hsl(30,6%,20%)] relative overflow-hidden">
            <div
              className="w-full bg-[hsl(40,50%,55%)]"
              style={{ height: '50%', animation: 'scrollPulse 2s ease-in-out infinite' }}
            />
          </div>
        </div>
      </section>

      {/* ==================== MARQUEE ==================== */}
      <div className="overflow-hidden bg-[hsl(30,5%,10%)] border-y border-[hsl(30,6%,16%)] py-4">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: 'marqueeScroll 30s linear infinite' }}
        >
          {[...Array(2)].map((_, rep) => (
            <div key={rep} className="flex items-center">
              {MARQUEE_ITEMS.map((item, i) => (
                <React.Fragment key={`${rep}-${i}`}>
                  <span className="text-[hsl(30,10%,85%)] uppercase tracking-[0.25em] text-xs font-sans px-6" style={{ fontWeight: 300 }}>
                    {item}
                  </span>
                  <span className="text-[hsl(40,50%,55%)] text-xs px-2">&#9670;</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section id="features" ref={setRef('features')} className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div {...sectionAnim('features')}>
            <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Why Choose Us</p>
            <h2 className="text-center font-serif text-3xl md:text-5xl mb-20 tracking-tight" style={{ fontWeight: 300 }}>The Noir & Bloom Difference</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} {...sectionAnim('features', 0.1 + i * 0.12)}>
                <Card className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-[hsl(40,50%,55%)]/20 transition-all duration-700 rounded-none group hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
                  <CardContent className="p-10 text-center space-y-6">
                    <div className="w-14 h-14 mx-auto flex items-center justify-center border border-[hsl(40,50%,55%)]/20 bg-[hsl(40,50%,55%)]/5 group-hover:bg-[hsl(40,50%,55%)]/10 group-hover:border-[hsl(40,50%,55%)]/40 transition-all duration-500">
                      <f.icon className="w-5 h-5 text-[hsl(40,50%,55%)]" />
                    </div>
                    <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>{f.title}</h3>
                    <p className="text-[hsl(30,8%,55%)] text-sm leading-relaxed font-sans" style={{ lineHeight: 1.9 }}>{f.desc}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES PREVIEW ==================== */}
      <section id="services-preview" ref={setRef('services-preview')} className="py-28 px-6 bg-[hsl(30,6%,7%)]">
        <div className="max-w-6xl mx-auto">
          <div {...sectionAnim('services-preview')}>
            <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Our Services</p>
            <h2 className="text-center font-serif text-3xl md:text-5xl mb-20 tracking-tight" style={{ fontWeight: 300 }}>Curated Treatments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_PREVIEW.map((s, i) => (
              <div key={i} {...sectionAnim('services-preview', 0.08 + i * 0.08)}>
                <Card
                  className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,18%)] hover:border-[hsl(40,50%,55%)]/30 transition-all duration-500 cursor-pointer group rounded-none hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsl(40,50%,55%,0.1)]"
                  onClick={() => onNavigate('services')}
                >
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 flex items-center justify-center border border-[hsl(40,50%,55%)]/15 bg-[hsl(40,50%,55%)]/5 group-hover:bg-[hsl(40,50%,55%)]/10 transition-all duration-500">
                        <s.icon className="w-4 h-4 text-[hsl(40,50%,55%)]" />
                      </div>
                      <span className="text-[hsl(30,8%,45%)] text-[10px] uppercase tracking-[0.2em] font-sans">{s.category}</span>
                    </div>
                    <h3 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>{s.name}</h3>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[hsl(40,50%,55%)] font-serif text-xl" style={{ fontWeight: 300 }}>Rs. {s.price}</span>
                      <ArrowRight className="w-4 h-4 text-[hsl(30,8%,45%)] group-hover:text-[hsl(40,50%,55%)] group-hover:translate-x-2 transition-all duration-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BOOKING TEASER ==================== */}
      <section id="booking-teaser" ref={setRef('booking-teaser')} className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(40,50%,55%)]/[0.03] via-transparent to-[hsl(40,60%,60%)]/[0.03]" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, hsl(40,50%,55%,0.06) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center" {...sectionAnim('booking-teaser')}>
          <p className="uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] font-sans mb-6">Ready for a Transformation?</p>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mb-6" style={{ fontWeight: 300 }}>Your Beauty Journey Awaits</h2>
          <div className="w-16 h-px bg-[hsl(40,50%,55%)]/40 mx-auto mb-8" />
          <p className="text-[hsl(30,8%,55%)] max-w-xl mx-auto font-sans text-sm mb-10" style={{ lineHeight: 1.9 }}>
            Book your appointment today and experience the luxury that Bengaluru has been talking about. Walk in ordinary, walk out extraordinary.
          </p>
          <Button
            onClick={() => onNavigate('booking')}
            className="relative overflow-hidden bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] px-12 py-4 uppercase tracking-[0.2em] text-xs font-sans rounded-none transition-all duration-500 hover:shadow-[0_0_40px_hsl(40,50%,55%,0.3)] hover:scale-105"
          >
            Book Your Visit
          </Button>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section id="testimonials" ref={setRef('testimonials')} className="py-28 px-6 bg-[hsl(30,6%,7%)]">
        <div className="max-w-4xl mx-auto" {...sectionAnim('testimonials')}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Testimonials</p>
          <h2 className="text-center font-serif text-3xl md:text-5xl mb-20 tracking-tight" style={{ fontWeight: 300 }}>What Our Clients Say</h2>
          <div className="relative">
            <div className="text-center px-12 py-8 space-y-8">
              <div className="flex justify-center gap-1.5">
                {[...Array(TESTIMONIALS[testimonialIdx]?.rating ?? 0)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[hsl(40,50%,55%)] text-[hsl(40,50%,55%)]" />
                ))}
              </div>
              <p
                className="font-serif text-xl md:text-2xl italic text-[hsl(30,10%,88%)] max-w-2xl mx-auto transition-all duration-500"
                style={{ lineHeight: 1.8, fontWeight: 300 }}
              >
                &ldquo;{TESTIMONIALS[testimonialIdx]?.text}&rdquo;
              </p>
              <div>
                <div className="w-8 h-px bg-[hsl(40,50%,55%)]/40 mx-auto mb-4" />
                <p className="text-[hsl(40,50%,55%)] uppercase tracking-[0.2em] text-[10px] font-sans">{TESTIMONIALS[testimonialIdx]?.name}</p>
              </div>
            </div>
            <div className="flex justify-center gap-2.5 mt-10">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`transition-all duration-500 ${i === testimonialIdx ? 'bg-[hsl(40,50%,55%)] w-8 h-1' : 'bg-[hsl(30,6%,20%)] w-1 h-1 hover:bg-[hsl(30,8%,35%)]'}`}
                />
              ))}
            </div>
            <button
              onClick={() => setTestimonialIdx(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-[hsl(30,6%,20%)] text-[hsl(30,8%,45%)] hover:text-[hsl(40,50%,55%)] hover:border-[hsl(40,50%,55%)]/40 transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTestimonialIdx(p => (p + 1) % TESTIMONIALS.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-[hsl(30,6%,20%)] text-[hsl(30,8%,45%)] hover:text-[hsl(40,50%,55%)] hover:border-[hsl(40,50%,55%)]/40 transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== INSTAGRAM ==================== */}
      <section id="instagram" ref={setRef('instagram')} className="py-28 px-6">
        <div className="max-w-6xl mx-auto" {...sectionAnim('instagram')}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Follow Us</p>
          <h2 className="text-center font-serif text-3xl md:text-5xl mb-20 tracking-tight" style={{ fontWeight: 300 }}>@noirbloom.salon</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {INSTA_TILES.map((tile, i) => (
              <div
                key={i}
                className="aspect-square border border-[hsl(30,6%,18%)] hover:border-[hsl(40,50%,55%)]/30 transition-all duration-700 cursor-pointer group relative overflow-hidden hover:scale-[1.02]"
                style={{
                  opacity: visible.has('instagram') ? 1 : 0,
                  transform: visible.has('instagram') ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                  transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.1 + i * 0.08}s`,
                }}
              >
                <img src={tile.img} alt={tile.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/50 backdrop-blur-[2px]">
                  <p className="text-white text-xs uppercase tracking-[0.2em] font-sans" style={{ fontWeight: 300 }}>{tile.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
