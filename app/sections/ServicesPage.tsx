'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, ArrowRight } from 'lucide-react'

const CATEGORIES = ['All', 'Hair', 'Skin', 'Nails', 'Bridal', 'Wellness']

const SERVICES = [
  { name: 'Signature Haircut', category: 'Hair', desc: 'Precision cut tailored to your face shape and personal style.', duration: '45 min', price: '1,500', gradient: 'from-amber-900/40 to-stone-900/60' },
  { name: 'Balayage Color', category: 'Hair', desc: 'Hand-painted highlights for a natural, sun-kissed finish.', duration: '2.5 hrs', price: '8,000', gradient: 'from-stone-800/50 to-amber-900/40' },
  { name: 'Keratin Treatment', category: 'Hair', desc: 'Smoothing treatment for frizz-free, silky hair lasting months.', duration: '3 hrs', price: '12,000', gradient: 'from-neutral-800/50 to-stone-800/60' },
  { name: 'Hair Spa & Scalp Therapy', category: 'Hair', desc: 'Deep conditioning with aromatherapy scalp massage.', duration: '1 hr', price: '2,800', gradient: 'from-rose-900/30 to-stone-900/50' },
  { name: 'Luxury Facial', category: 'Skin', desc: 'Multi-step facial with premium serums and LED therapy.', duration: '1 hr', price: '3,500', gradient: 'from-amber-800/30 to-neutral-900/50' },
  { name: 'Chemical Peel', category: 'Skin', desc: 'Professional-grade peel for radiant, renewed skin.', duration: '45 min', price: '4,500', gradient: 'from-stone-700/40 to-rose-900/40' },
  { name: 'HydraFacial', category: 'Skin', desc: 'Deep cleanse, extract, and hydrate for an instant glow.', duration: '1 hr', price: '5,000', gradient: 'from-neutral-800/40 to-amber-800/30' },
  { name: 'Gel Manicure', category: 'Nails', desc: 'Long-lasting gel polish with cuticle care and hand massage.', duration: '1 hr', price: '1,200', gradient: 'from-rose-800/30 to-stone-800/50' },
  { name: 'Nail Art Design', category: 'Nails', desc: 'Custom hand-painted nail art by our in-house artist.', duration: '1.5 hrs', price: '2,000', gradient: 'from-amber-900/30 to-rose-900/40' },
  { name: 'Bridal Makeup Package', category: 'Bridal', desc: 'Complete bridal look including trials, day-of makeup and hair.', duration: '4 hrs', price: '25,000', gradient: 'from-stone-800/40 to-amber-800/40' },
  { name: 'Pre-Wedding Glow Package', category: 'Bridal', desc: 'Month-long program: facials, body polish, and hair treatments.', duration: 'Package', price: '35,000', gradient: 'from-amber-700/30 to-stone-900/50' },
  { name: 'Swedish Massage', category: 'Wellness', desc: 'Full-body relaxation massage with aromatic essential oils.', duration: '1 hr', price: '3,000', gradient: 'from-neutral-700/40 to-stone-800/50' },
  { name: 'Aromatherapy Session', category: 'Wellness', desc: 'Customized essential oil therapy for mind-body balance.', duration: '1.5 hrs', price: '3,500', gradient: 'from-rose-900/30 to-amber-900/40' },
  { name: 'Luxury Pedicure', category: 'Nails', desc: 'Spa pedicure with exfoliation, mask, and polish.', duration: '1 hr', price: '1,500', gradient: 'from-stone-900/40 to-neutral-800/40' },
]

interface ServicesPageProps {
  onNavigate: (page: string, service?: string) => void
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [headerVisible, setHeaderVisible] = useState(false)
  const [cardsVisible, setCardsVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 200)
    const timer2 = setTimeout(() => setCardsVisible(true), 500)
    return () => { clearTimeout(timer); clearTimeout(timer2) }
  }, [])

  const filtered = activeCategory === 'All' ? SERVICES : SERVICES.filter(s => s.category === activeCategory)

  return (
    <div className="min-h-screen pt-28 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with entrance animation */}
        <div
          ref={headerRef}
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(40px)',
            filter: headerVisible ? 'blur(0)' : 'blur(6px)',
            transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Our Services</p>
          <h1 className="text-center font-serif text-4xl md:text-6xl mb-4 tracking-tight" style={{ fontWeight: 300 }}>Beauty Redefined</h1>
          <p className="text-center text-[hsl(30,8%,50%)] max-w-xl mx-auto mb-14 font-sans text-sm" style={{ lineHeight: 1.9 }}>Each treatment is a carefully curated experience designed to enhance your natural beauty.</p>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-14"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
          }}
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-500 border ${
                activeCategory === cat
                  ? 'bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] border-[hsl(40,50%,55%)] shadow-[0_0_20px_hsl(40,50%,55%,0.2)]'
                  : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)] hover:border-[hsl(40,50%,55%)]/40 hover:text-[hsl(30,10%,85%)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s, i) => (
            <Card
              key={`${activeCategory}-${i}`}
              className="bg-[hsl(30,6%,8%)] border-[hsl(30,6%,16%)] hover:border-[hsl(40,50%,55%)]/25 transition-all duration-700 group rounded-none overflow-hidden hover:-translate-y-3 hover:shadow-[0_25px_60px_-15px_hsl(40,50%,55%,0.08)]"
              style={{
                opacity: cardsVisible ? 1 : 0,
                transform: cardsVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.96)',
                filter: cardsVisible ? 'blur(0)' : 'blur(4px)',
                transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.06}s`,
              }}
            >
              <div className={`h-44 bg-gradient-to-br ${s.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-3 right-3 bg-[hsl(30,8%,6%)]/70 backdrop-blur-md px-3 py-1.5">
                  <span className="text-[hsl(40,50%,55%)] text-[9px] uppercase tracking-[0.15em] font-sans">{s.category}</span>
                </div>
              </div>
              <CardContent className="p-7 space-y-3">
                <h3 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>{s.name}</h3>
                <p className="text-[hsl(30,8%,50%)] text-sm font-sans" style={{ lineHeight: 1.9 }}>{s.desc}</p>
                <div className="flex items-center gap-3 text-[hsl(30,8%,45%)]">
                  <Clock className="w-3 h-3" />
                  <span className="text-[10px] font-sans tracking-wider">{s.duration}</span>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <span className="text-[hsl(40,50%,55%)] font-serif text-xl" style={{ fontWeight: 300 }}>Rs. {s.price}</span>
                  <Button
                    onClick={() => onNavigate('booking', s.name)}
                    className="bg-transparent border border-[hsl(40,50%,55%)]/30 text-[hsl(40,50%,55%)] hover:bg-[hsl(40,50%,55%)] hover:text-[hsl(30,8%,6%)] text-[10px] uppercase tracking-[0.12em] font-sans transition-all duration-500 rounded-none px-4 py-2 h-auto hover:shadow-[0_0_20px_hsl(40,50%,55%,0.2)]"
                  >
                    Book This Service <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
