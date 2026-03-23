'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { ChevronLeft, ChevronRight, X, MapPin, Phone, Mail, Clock, MessageCircle, Award, Users, Calendar, Star } from 'lucide-react'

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

// ==================== GALLERY DATA ====================
const GALLERY_CATEGORIES = ['All', 'Hair', 'Makeup', 'Nails', 'Bridal', 'Before & After']

const GALLERY_TILES = [
  { category: 'Hair', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80', label: 'Golden Balayage', h: 'tall' },
  { category: 'Makeup', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80', label: 'Evening Glam', h: 'short' },
  { category: 'Nails', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80', label: 'French Tips', h: 'short' },
  { category: 'Bridal', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', label: 'Bridal Radiance', h: 'tall' },
  { category: 'Hair', img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80', label: 'Layered Cut', h: 'short' },
  { category: 'Before & After', img: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80', label: 'Color Transform', h: 'tall' },
  { category: 'Makeup', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80', label: 'Dewy Skin', h: 'short' },
  { category: 'Nails', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80', label: 'Marble Art', h: 'tall' },
  { category: 'Hair', img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80', label: 'Blowout Style', h: 'short' },
  { category: 'Bridal', img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80', label: 'Mehndi Look', h: 'short' },
  { category: 'Before & After', img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80', label: 'Skin Revival', h: 'tall' },
  { category: 'Makeup', img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80', label: 'Smokey Eye', h: 'short' },
  { category: 'Nails', img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80', label: 'Chrome Finish', h: 'short' },
  { category: 'Hair', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80', label: 'Updo Elegance', h: 'tall' },
  { category: 'Bridal', img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80', label: 'Reception Ready', h: 'short' },
  { category: 'Before & After', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80', label: 'Hair Recovery', h: 'short' },
  { category: 'Makeup', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80', label: 'Natural Glow', h: 'tall' },
  { category: 'Wellness', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80', label: 'Spa Moment', h: 'short' },
]

// ==================== ABOUT DATA ====================
const STATS = [
  { icon: Users, value: '10,000+', label: 'Happy Clients' },
  { icon: Calendar, value: '5+', label: 'Years of Excellence' },
  { icon: Star, value: '4.9', label: 'Average Rating' },
  { icon: Award, value: '12', label: 'Industry Awards' },
]

const TEAM = [
  { name: 'Meera Kapoor', role: 'Founder & Lead Stylist', bio: 'With a decade of experience in luxury salons across Mumbai and London, Meera founded Noir & Bloom to bring world-class artistry to Bengaluru.', specialty: 'Hair Color & Bridal', img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80' },
  { name: 'Anjali Rao', role: 'Skin Care Director', bio: 'Certified dermal therapist trained in Paris. Anjali curates every skincare protocol with clinical precision and artistic sensibility.', specialty: 'Advanced Facials', img: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80' },
  { name: 'Karan Mehta', role: 'Creative Director', bio: 'Award-winning stylist known for his editorial cuts. Karan brings fashion-forward vision to every consultation.', specialty: 'Precision Cuts', img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80' },
  { name: 'Pooja Desai', role: 'Nail Art Specialist', bio: 'Pooja trained in Tokyo and brings Japanese nail artistry techniques. Her intricate designs are miniature works of art.', specialty: 'Nail Art', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80' },
]

const AWARDS_LIST = [
  { title: 'Best Luxury Salon', org: 'Bengaluru Beauty Awards 2023', year: '2023' },
  { title: 'Excellence in Hair Color', org: 'India Salon Federation', year: '2024' },
  { title: 'Top 10 Bridal Studios', org: 'WeddingSutra Awards', year: '2024' },
]

// ==================== GALLERY PAGE ====================
interface GalleryPageProps {
  onNavigate: (page: string) => void
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [gridVisible, setGridVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHeaderVisible(true), 200)
    const t2 = setTimeout(() => setGridVisible(true), 500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const filtered = activeFilter === 'All' ? GALLERY_TILES : GALLERY_TILES.filter(t => t.category === activeFilter)

  return (
    <div className="min-h-screen pt-28 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(40px)',
          filter: headerVisible ? 'blur(0)' : 'blur(6px)',
          transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Portfolio</p>
          <h1 className="text-center font-serif text-4xl md:text-6xl mb-4 tracking-tight" style={{ fontWeight: 300 }}>Our Gallery</h1>
          <p className="text-center text-[hsl(30,8%,50%)] max-w-xl mx-auto mb-14 font-sans text-sm" style={{ lineHeight: 1.9 }}>A showcase of artistry, transformation, and beauty from our studio.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-14" style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
        }}>
          {GALLERY_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-500 border ${
                activeFilter === cat
                  ? 'bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] border-[hsl(40,50%,55%)] shadow-[0_0_20px_hsl(40,50%,55%,0.2)]'
                  : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)] hover:border-[hsl(40,50%,55%)]/40 hover:text-[hsl(30,10%,85%)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-3 space-y-3">
          {filtered.map((tile, i) => (
            <div
              key={`${activeFilter}-${i}`}
              onClick={() => setLightboxIdx(i)}
              className={`bg-[hsl(30,6%,10%)] border border-[hsl(30,6%,16%)] hover:border-[hsl(40,50%,55%)]/25 transition-all duration-700 cursor-pointer group relative overflow-hidden break-inside-avoid ${tile.h === 'tall' ? 'h-72' : 'h-48'} hover:shadow-[0_20px_60px_-15px_hsl(40,50%,55%,0.08)]`}
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                filter: gridVisible ? 'blur(0)' : 'blur(4px)',
                transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s`,
              }}
            >
              <img src={tile.img} alt={tile.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              {/* Inner zoom on hover */}
              <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <div>
                  <p className="text-white text-sm font-serif tracking-wide">{tile.label}</p>
                  <p className="text-white/50 text-[9px] uppercase tracking-[0.15em] font-sans mt-1">{tile.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={lightboxIdx !== null} onOpenChange={() => setLightboxIdx(null)}>
        <DialogContent className="bg-[hsl(30,6%,6%)] border-[hsl(30,6%,16%)] rounded-none max-w-3xl p-0">
          {lightboxIdx !== null && filtered[lightboxIdx] && (
            <div className="relative">
              <div className={`w-full h-[60vh] bg-[hsl(30,6%,8%)] relative overflow-hidden`}>
                <img src={filtered[lightboxIdx].img} alt={filtered[lightboxIdx].label} className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-5 left-5">
                <p className="text-white font-serif text-xl tracking-wide">{filtered[lightboxIdx].label}</p>
                <p className="text-white/50 text-[10px] uppercase tracking-[0.15em] font-sans mt-1">{filtered[lightboxIdx].category}</p>
              </div>
              <button onClick={() => setLightboxIdx(null)} className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-black/40 text-white hover:bg-black/60 transition-all duration-300 backdrop-blur-sm">
                <X className="w-4 h-4" />
              </button>
              <button onClick={() => setLightboxIdx(p => p !== null ? (p - 1 + filtered.length) % filtered.length : null)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/40 text-white hover:bg-black/60 transition-all duration-300 backdrop-blur-sm">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setLightboxIdx(p => p !== null ? (p + 1) % filtered.length : null)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/40 text-white hover:bg-black/60 transition-all duration-300 backdrop-blur-sm">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ==================== ABOUT PAGE ====================
interface AboutPageProps {
  onNavigate: (page: string) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { visible, setRef } = useScrollReveal()

  const sectionAnim = (id: string, delay = 0) => ({
    style: {
      opacity: visible.has(id) ? 1 : 0,
      transform: visible.has(id) ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.97)',
      filter: visible.has(id) ? 'blur(0px)' : 'blur(4px)',
      transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
    }
  })

  return (
    <div className="min-h-screen pt-28 pb-24">
      {/* Hero */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 30%, hsl(40,50%,55%,0.04) 0%, transparent 60%), linear-gradient(180deg, hsl(30,8%,6%) 0%, hsl(30,6%,8%) 100%)',
        }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
        }} />
        <div className="relative max-w-3xl mx-auto text-center space-y-8">
          <p className="uppercase tracking-[0.3em] text-[hsl(40,50%,55%)] text-[10px] font-sans">About Us</p>
          <h1 className="font-serif text-4xl md:text-7xl tracking-tight" style={{ fontWeight: 300 }}>Our Story</h1>
          <div className="w-16 h-px bg-[hsl(40,50%,55%)]/40 mx-auto" />
          <p className="text-[hsl(30,8%,55%)] font-sans text-sm max-w-2xl mx-auto" style={{ lineHeight: 1.9 }}>Founded in 2019 on the vibrant streets of Bengaluru, Noir & Bloom was born from a simple belief: everyone deserves to feel extraordinary. What started as a boutique studio has grown into one of the city&apos;s most sought-after luxury salons.</p>
          <p className="text-[hsl(30,8%,55%)] font-sans text-sm max-w-2xl mx-auto" style={{ lineHeight: 1.9 }}>Our name reflects our philosophy. &ldquo;Noir&rdquo; represents the elegance and depth of timeless beauty, while &ldquo;Bloom&rdquo; symbolizes transformation and the blossoming of confidence that comes with expert care.</p>
        </div>
      </section>

      {/* Stats */}
      <section id="about-stats" ref={setRef('about-stats')} className="py-20 px-6 bg-[hsl(30,6%,7%)] border-y border-[hsl(30,6%,14%)]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10" {...sectionAnim('about-stats')}>
          {STATS.map((s, i) => (
            <div key={i} className="text-center space-y-3" style={{
              transitionDelay: `${i * 0.1}s`,
            }}>
              <s.icon className="w-5 h-5 mx-auto text-[hsl(40,50%,55%)]" />
              <p className="font-serif text-4xl text-[hsl(40,50%,55%)]" style={{ fontWeight: 300 }}>{s.value}</p>
              <p className="text-[hsl(30,8%,45%)] text-[10px] uppercase tracking-[0.2em] font-sans">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="about-team" ref={setRef('about-team')} className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div {...sectionAnim('about-team')}>
            <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Our Team</p>
            <h2 className="text-center font-serif text-3xl md:text-5xl mb-20 tracking-tight" style={{ fontWeight: 300 }}>Meet the Artists</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((t, i) => (
              <div key={i} {...sectionAnim('about-team', 0.1 + i * 0.1)}>
                <Card className="bg-[hsl(30,6%,8%)] border-[hsl(30,6%,16%)] hover:border-[hsl(40,50%,55%)]/20 transition-all duration-700 rounded-none group hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
                  <CardContent className="p-7 space-y-4">
                    <div className="w-full h-44 overflow-hidden relative mb-2">
                      <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <h3 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>{t.name}</h3>
                    <p className="text-[hsl(40,50%,55%)] text-[10px] uppercase tracking-[0.15em] font-sans">{t.role}</p>
                    <p className="text-[hsl(30,8%,50%)] text-xs font-sans" style={{ lineHeight: 1.9 }}>{t.bio}</p>
                    <p className="text-[hsl(30,6%,25%)] text-[10px] font-sans border-t border-[hsl(30,6%,16%)] pt-3 mt-2 tracking-wider">Specialty: {t.specialty}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section id="about-awards" ref={setRef('about-awards')} className="py-20 px-6 bg-[hsl(30,6%,7%)]">
        <div className="max-w-4xl mx-auto" {...sectionAnim('about-awards')}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Recognition</p>
          <h2 className="text-center font-serif text-3xl md:text-4xl mb-14 tracking-tight" style={{ fontWeight: 300 }}>Awards & Accolades</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AWARDS_LIST.map((a, i) => (
              <div key={i} className="text-center p-8 border border-[hsl(30,6%,16%)] space-y-3 hover:border-[hsl(40,50%,55%)]/20 transition-all duration-500 hover:-translate-y-1" style={{
                opacity: visible.has('about-awards') ? 1 : 0,
                transform: visible.has('about-awards') ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.7s ease ${0.2 + i * 0.1}s`,
              }}>
                <Award className="w-6 h-6 mx-auto text-[hsl(40,50%,55%)]" />
                <h3 className="font-serif text-sm tracking-wide" style={{ fontWeight: 400 }}>{a.title}</h3>
                <p className="text-[hsl(30,8%,45%)] text-[10px] font-sans tracking-wider">{a.org}</p>
                <p className="text-[hsl(40,50%,55%)] text-[10px] font-sans">{a.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Map */}
      <section id="about-cta" ref={setRef('about-cta')} className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center" {...sectionAnim('about-cta')}>
          <p className="uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] font-sans mb-6">Visit Us</p>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight mb-4" style={{ fontWeight: 300 }}>Come Experience Noir & Bloom</h2>
          <div className="w-16 h-px bg-[hsl(40,50%,55%)]/40 mx-auto mb-6" />
          <p className="text-[hsl(30,8%,50%)] font-sans text-sm max-w-xl mx-auto mb-10" style={{ lineHeight: 1.9 }}>42, MG Road, Bengaluru, Karnataka 560001</p>
          <Button
            onClick={() => onNavigate('booking')}
            className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none px-10 py-3.5 transition-all duration-500 hover:shadow-[0_0_30px_hsl(40,50%,55%,0.25)] hover:scale-105"
          >
            Book Your Visit
          </Button>
          <div className="mt-12 border border-[hsl(30,6%,16%)] overflow-hidden">
            <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=77.6000%2C12.9700%2C77.6200%2C12.9800&layer=mapnik" width="100%" height="300" className="border-0 opacity-60 grayscale" title="Salon Location" />
          </div>
        </div>
      </section>
    </div>
  )
}

// ==================== CONTACT PAGE ====================
interface ContactPageProps {
  onNavigate: (page: string) => void
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHeaderVisible(true), 200)
    const t2 = setTimeout(() => setContentVisible(true), 500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const handleSubmit = () => {
    if (contactForm.name && contactForm.email && contactForm.message) {
      setSubmitted(true)
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(40px)',
          filter: headerVisible ? 'blur(0)' : 'blur(6px)',
          transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Get in Touch</p>
          <h1 className="text-center font-serif text-4xl md:text-6xl mb-14 tracking-tight" style={{ fontWeight: 300 }}>Contact Us</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14" style={{
          opacity: contentVisible ? 1 : 0,
          transform: contentVisible ? 'translateY(0)' : 'translateY(30px)',
          filter: contentVisible ? 'blur(0)' : 'blur(4px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          {/* Form */}
          <div className="space-y-6">
            {submitted ? (
              <div className="p-10 border border-[hsl(40,50%,55%)]/20 bg-[hsl(40,50%,55%)]/[0.03] text-center space-y-5">
                <div className="w-14 h-14 mx-auto border border-[hsl(40,50%,55%)]/30 flex items-center justify-center bg-[hsl(40,50%,55%)]/5">
                  <Mail className="w-5 h-5 text-[hsl(40,50%,55%)]" />
                </div>
                <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>Thank You!</h3>
                <p className="text-[hsl(30,8%,50%)] text-sm font-sans" style={{ lineHeight: 1.9 }}>We&apos;ll get back to you within 24 hours.</p>
                <Button
                  onClick={() => { setSubmitted(false); setContactForm({ name: '', email: '', phone: '', message: '' }) }}
                  variant="outline"
                  className="border-[hsl(30,6%,20%)] text-foreground uppercase tracking-[0.15em] text-[10px] font-sans rounded-none hover:border-[hsl(40,50%,55%)]/40 transition-all duration-300"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Full Name *</Label>
                  <Input value={contactForm.name} onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Email *</Label>
                  <Input value={contactForm.email} onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))} type="email" placeholder="you@email.com" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Phone</Label>
                  <Input value={contactForm.phone} onChange={e => setContactForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Message *</Label>
                  <Textarea value={contactForm.message} onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} placeholder="Tell us how we can help..." rows={5} className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                </div>
                <Button
                  onClick={handleSubmit}
                  disabled={!contactForm.name || !contactForm.email || !contactForm.message}
                  className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none w-full py-3.5 disabled:opacity-40 transition-all duration-500 hover:shadow-[0_0_30px_hsl(40,50%,55%,0.25)] hover:scale-[1.01]"
                >
                  Send Message
                </Button>
              </>
            )}
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div className="space-y-8">
              {[
                { icon: MapPin, label: 'Address', value: '42, MG Road, Bengaluru, Karnataka 560001' },
                { icon: Phone, label: 'Phone', value: '+91 80 4567 8901' },
                { icon: Mail, label: 'Email', value: 'hello@noirbloom.in' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 group">
                  <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center border border-[hsl(40,50%,55%)]/15 bg-[hsl(40,50%,55%)]/5 group-hover:bg-[hsl(40,50%,55%)]/10 group-hover:border-[hsl(40,50%,55%)]/30 transition-all duration-500">
                    <item.icon className="w-4 h-4 text-[hsl(40,50%,55%)]" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(40,50%,55%)] mb-1">{item.label}</p>
                    <p className="text-sm font-sans text-[hsl(30,10%,85%)]" style={{ lineHeight: 1.8 }}>{item.value}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-5 group">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center border border-[hsl(40,50%,55%)]/15 bg-[hsl(40,50%,55%)]/5 group-hover:bg-[hsl(40,50%,55%)]/10 group-hover:border-[hsl(40,50%,55%)]/30 transition-all duration-500">
                  <Clock className="w-4 h-4 text-[hsl(40,50%,55%)]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(40,50%,55%)] mb-1">Hours</p>
                  <p className="text-sm font-sans text-[hsl(30,10%,85%)]" style={{ lineHeight: 1.8 }}>Mon - Sat: 10:00 AM - 8:00 PM</p>
                  <p className="text-sm font-sans text-[hsl(30,10%,85%)]">Sunday: 11:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
            <a
              href="https://wa.me/918045678901"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3.5 border border-green-800/30 text-green-400 hover:bg-green-900/15 transition-all duration-500 text-[10px] uppercase tracking-[0.15em] font-sans w-fit hover:shadow-[0_0_20px_rgba(34,197,94,0.1)]"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="mt-20 border border-[hsl(30,6%,16%)] overflow-hidden" style={{
          opacity: contentVisible ? 1 : 0,
          transform: contentVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s',
        }}>
          <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=77.6000%2C12.9700%2C77.6200%2C12.9800&layer=mapnik" width="100%" height="350" className="border-0 opacity-60 grayscale" title="Salon Location" />
        </div>
      </div>
    </div>
  )
}
