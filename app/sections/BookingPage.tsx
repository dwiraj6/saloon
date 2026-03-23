'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Check, ChevronLeft, ChevronRight, CreditCard, Smartphone } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const SERVICE_CATEGORIES: Record<string, string[]> = {
  'Hair': ['Signature Haircut', 'Balayage Color', 'Keratin Treatment', 'Hair Spa & Scalp Therapy'],
  'Skin': ['Luxury Facial', 'Chemical Peel', 'HydraFacial'],
  'Nails': ['Gel Manicure', 'Nail Art Design', 'Luxury Pedicure'],
  'Bridal': ['Bridal Makeup Package', 'Pre-Wedding Glow Package'],
  'Wellness': ['Swedish Massage', 'Aromatherapy Session'],
}

const STYLISTS = [
  { name: 'Meera', role: 'Senior Stylist', experience: '8 years', specialty: 'Hair Color & Bridal', img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=300&q=80' },
  { name: 'Anjali', role: 'Skin Specialist', experience: '6 years', specialty: 'Facials & Peels', img: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=300&q=80' },
  { name: 'Karan', role: 'Creative Director', experience: '10 years', specialty: 'Precision Cuts & Styling', img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&q=80' },
  { name: 'Pooja', role: 'Nail Artist', experience: '5 years', specialty: 'Nail Art & Extensions', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&q=80' },
]

const TIME_SLOTS = [
  { time: '10:00 AM', available: true }, { time: '10:30 AM', available: true },
  { time: '11:00 AM', available: false }, { time: '11:30 AM', available: true },
  { time: '12:00 PM', available: true }, { time: '12:30 PM', available: false },
  { time: '1:00 PM', available: true }, { time: '1:30 PM', available: true },
  { time: '2:00 PM', available: true }, { time: '2:30 PM', available: false },
  { time: '3:00 PM', available: true }, { time: '3:30 PM', available: true },
  { time: '4:00 PM', available: true }, { time: '4:30 PM', available: true },
  { time: '5:00 PM', available: false }, { time: '5:30 PM', available: true },
]

interface BookingPageProps {
  onNavigate: (page: string) => void
  preSelectedService?: string
}

export default function BookingPage({ onNavigate, preSelectedService }: BookingPageProps) {
  const [step, setStep] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedService, setSelectedService] = useState(preSelectedService ?? '')
  const [selectedStylist, setSelectedStylist] = useState('')
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi')
  const [showSuccess, setShowSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvv: '' })
  const [stepVisible, setStepVisible] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHeaderVisible(true), 200)
    const t2 = setTimeout(() => setStepVisible(true), 400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  // Reset step animation on step change
  useEffect(() => {
    setStepVisible(false)
    const timer = setTimeout(() => setStepVisible(true), 100)
    return () => clearTimeout(timer)
  }, [step])

  // Auto-detect category from preSelectedService
  useEffect(() => {
    if (preSelectedService) {
      for (const [cat, services] of Object.entries(SERVICE_CATEGORIES)) {
        if (services.includes(preSelectedService)) {
          setSelectedCategory(cat)
          break
        }
      }
    }
  }, [preSelectedService])

  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDay = new Date(currentYear, currentMonth, 1).getDay()
  const monthName = today.toLocaleString('default', { month: 'long' })

  const canProceed = () => {
    if (step === 1) return selectedCategory && selectedService
    if (step === 2) return selectedStylist
    if (step === 3) return selectedDate && selectedTime
    if (step === 4) return form.name && form.phone && form.email
    return false
  }

  const steps = ['Service', 'Stylist', 'Date & Time', 'Details']

  const stepContentStyle = {
    opacity: stepVisible ? 1 : 0,
    transform: stepVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.98)',
    filter: stepVisible ? 'blur(0)' : 'blur(4px)',
    transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          filter: headerVisible ? 'blur(0)' : 'blur(6px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <p className="text-center uppercase tracking-[0.25em] text-[hsl(40,50%,55%)] text-[10px] mb-4 font-sans">Book Appointment</p>
          <h1 className="text-center font-serif text-4xl md:text-6xl mb-14 tracking-tight" style={{ fontWeight: 300 }}>Reserve Your Visit</h1>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-14">
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center gap-2 transition-all duration-500 ${i + 1 <= step ? 'text-[hsl(40,50%,55%)]' : 'text-[hsl(30,8%,45%)]'}`}>
                <div className={`w-9 h-9 flex items-center justify-center text-[10px] font-sans border transition-all duration-500 ${
                  i + 1 < step
                    ? 'bg-[hsl(40,50%,55%)] border-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] shadow-[0_0_15px_hsl(40,50%,55%,0.25)]'
                    : i + 1 === step
                      ? 'border-[hsl(40,50%,55%)] text-[hsl(40,50%,55%)]'
                      : 'border-[hsl(30,6%,20%)]'
                }`}>
                  {i + 1 < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className="text-[10px] uppercase tracking-[0.15em] font-sans hidden sm:inline">{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-px transition-all duration-500 ${i + 1 < step ? 'bg-[hsl(40,50%,55%)]' : 'bg-[hsl(30,6%,20%)]'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Service */}
        {step === 1 && (
          <div style={stepContentStyle} className="space-y-6">
            <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>Select Category</h3>
            <div className="flex flex-wrap gap-2">
              {Object.keys(SERVICE_CATEGORIES).map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setSelectedService('') }}
                  className={`px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-500 border ${
                    selectedCategory === cat
                      ? 'bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] border-[hsl(40,50%,55%)] shadow-[0_0_20px_hsl(40,50%,55%,0.2)]'
                      : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)] hover:border-[hsl(40,50%,55%)]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {selectedCategory && (
              <div className="space-y-3">
                <h3 className="font-serif text-xl tracking-wide mt-8" style={{ fontWeight: 400 }}>Select Service</h3>
                {(SERVICE_CATEGORIES[selectedCategory] ?? []).map((svc, i) => (
                  <button
                    key={svc}
                    onClick={() => setSelectedService(svc)}
                    className={`w-full text-left p-5 border transition-all duration-500 hover:-translate-y-0.5 ${
                      selectedService === svc
                        ? 'border-[hsl(40,50%,55%)] bg-[hsl(40,50%,55%)]/8 shadow-[0_0_20px_hsl(40,50%,55%,0.08)]'
                        : 'border-[hsl(30,6%,20%)] hover:border-[hsl(40,50%,55%)]/30'
                    }`}
                    style={{
                      transitionDelay: `${i * 0.05}s`,
                    }}
                  >
                    <span className="font-serif tracking-wide text-sm">{svc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 2: Stylist */}
        {step === 2 && (
          <div style={stepContentStyle} className="space-y-6">
            <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>Choose Your Stylist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {STYLISTS.map((s, i) => (
                <Card
                  key={s.name}
                  onClick={() => setSelectedStylist(s.name)}
                  className={`cursor-pointer transition-all duration-500 rounded-none hover:-translate-y-2 ${
                    selectedStylist === s.name
                      ? 'border-[hsl(40,50%,55%)] bg-[hsl(40,50%,55%)]/5 shadow-[0_20px_60px_-15px_hsl(40,50%,55%,0.15)]'
                      : 'bg-[hsl(30,6%,8%)] border-[hsl(30,6%,18%)] hover:border-[hsl(40,50%,55%)]/30'
                  }`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <CardContent className="p-7 space-y-3">
                    <div className="w-16 h-16 overflow-hidden border border-[hsl(40,50%,55%)]/15">
                      <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>{s.name}</h4>
                    <p className="text-[hsl(40,50%,55%)] text-[10px] uppercase tracking-[0.15em] font-sans">{s.role}</p>
                    <p className="text-[hsl(30,8%,50%)] text-sm font-sans">{s.experience} experience</p>
                    <p className="text-[hsl(30,8%,40%)] text-[10px] font-sans tracking-wider">{s.specialty}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div style={stepContentStyle} className="space-y-6">
            <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>Pick Date & Time</h3>
            <Card className="bg-[hsl(30,6%,8%)] border-[hsl(30,6%,18%)] rounded-none">
              <CardContent className="p-7">
                <p className="text-center font-serif text-lg mb-5 tracking-wide">{monthName} {currentYear}</p>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <span key={d} className="text-[hsl(30,8%,45%)] text-[9px] uppercase tracking-[0.15em] font-sans py-2">{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {[...Array(firstDay)].map((_, i) => <div key={`e-${i}`} />)}
                  {[...Array(daysInMonth)].map((_, i) => {
                    const day = i + 1
                    const isPast = day < today.getDate()
                    return (
                      <button
                        key={day}
                        disabled={isPast}
                        onClick={() => setSelectedDate(day)}
                        className={`py-2.5 text-sm font-sans transition-all duration-300 ${
                          isPast
                            ? 'text-[hsl(30,6%,18%)] cursor-not-allowed'
                            : selectedDate === day
                              ? 'bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] shadow-[0_0_15px_hsl(40,50%,55%,0.25)]'
                              : 'text-foreground hover:bg-[hsl(30,5%,14%)]'
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
            {selectedDate && (
              <div className="space-y-3">
                <h4 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>Available Times</h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot, i) => (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-2.5 px-3 text-[10px] font-sans transition-all duration-500 border tracking-wider ${
                        !slot.available
                          ? 'border-[hsl(30,6%,16%)]/50 text-[hsl(30,6%,18%)] cursor-not-allowed line-through'
                          : selectedTime === slot.time
                            ? 'border-[hsl(40,50%,55%)] bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] shadow-[0_0_15px_hsl(40,50%,55%,0.2)]'
                            : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)] hover:border-[hsl(40,50%,55%)]/40'
                      }`}
                      style={{ transitionDelay: `${i * 0.02}s` }}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Details */}
        {step === 4 && (
          <div style={stepContentStyle} className="space-y-6">
            <h3 className="font-serif text-xl tracking-wide" style={{ fontWeight: 400 }}>Your Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Full Name *</Label>
                <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Phone *</Label>
                <Input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Email *</Label>
                <Input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} type="email" placeholder="you@email.com" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.15em] font-sans text-[hsl(30,8%,50%)]">Special Requests</Label>
                <Textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Any preferences..." className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
              </div>
            </div>

            <div className="space-y-4 mt-8">
              <h4 className="font-serif text-lg tracking-wide" style={{ fontWeight: 400 }}>Payment Method</h4>
              <div className="flex gap-3">
                <button
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex items-center gap-2 px-6 py-3 border text-[10px] uppercase tracking-[0.15em] font-sans transition-all duration-500 ${
                    paymentMethod === 'upi'
                      ? 'border-[hsl(40,50%,55%)] bg-[hsl(40,50%,55%)]/8 text-[hsl(40,50%,55%)] shadow-[0_0_15px_hsl(40,50%,55%,0.1)]'
                      : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" /> UPI
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-2 px-6 py-3 border text-[10px] uppercase tracking-[0.15em] font-sans transition-all duration-500 ${
                    paymentMethod === 'card'
                      ? 'border-[hsl(40,50%,55%)] bg-[hsl(40,50%,55%)]/8 text-[hsl(40,50%,55%)] shadow-[0_0_15px_hsl(40,50%,55%,0.1)]'
                      : 'border-[hsl(30,6%,20%)] text-[hsl(30,8%,50%)]'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Card
                </button>
              </div>
              {paymentMethod === 'upi' && (
                <div className="p-8 border border-[hsl(30,6%,18%)] bg-[hsl(30,6%,8%)] flex flex-col items-center gap-4">
                  <div className="w-40 h-40 bg-white flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
                      <span className="text-white text-[10px] font-sans tracking-wider">QR Code</span>
                    </div>
                  </div>
                  <p className="text-[hsl(30,8%,45%)] text-[10px] font-sans tracking-wider">Scan with any UPI app to pay</p>
                </div>
              )}
              {paymentMethod === 'card' && (
                <div className="space-y-3 p-8 border border-[hsl(30,6%,18%)] bg-[hsl(30,6%,8%)]">
                  <Input value={cardForm.number} onChange={e => setCardForm(p => ({ ...p, number: e.target.value }))} placeholder="Card Number" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                  <div className="grid grid-cols-2 gap-3">
                    <Input value={cardForm.expiry} onChange={e => setCardForm(p => ({ ...p, expiry: e.target.value }))} placeholder="MM/YY" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                    <Input value={cardForm.cvv} onChange={e => setCardForm(p => ({ ...p, cvv: e.target.value }))} placeholder="CVV" className="bg-[hsl(30,5%,11%)] border-[hsl(30,6%,20%)] rounded-none text-sm font-sans focus:border-[hsl(40,50%,55%)] focus:shadow-[0_0_15px_hsl(40,50%,55%,0.1)] transition-all duration-300" />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-12">
          <Button
            disabled={step === 1}
            onClick={() => setStep(s => s - 1)}
            variant="outline"
            className="border-[hsl(30,6%,20%)] text-foreground hover:bg-[hsl(30,5%,14%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none transition-all duration-500 hover:border-[hsl(40,50%,55%)]/30"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          {step < 4 ? (
            <Button
              disabled={!canProceed()}
              onClick={() => setStep(s => s + 1)}
              className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none disabled:opacity-40 transition-all duration-500 hover:shadow-[0_0_25px_hsl(40,50%,55%,0.25)] hover:scale-105"
            >
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              disabled={!canProceed()}
              onClick={() => setShowSuccess(true)}
              className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none disabled:opacity-40 transition-all duration-500 hover:shadow-[0_0_25px_hsl(40,50%,55%,0.25)] hover:scale-105"
            >
              Confirm Booking
            </Button>
          )}
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-[hsl(30,6%,8%)] border-[hsl(30,6%,18%)] rounded-none max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl tracking-wide text-center" style={{ fontWeight: 300 }}>Booking Confirmed</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 text-center py-4">
            <div className="w-16 h-16 mx-auto bg-[hsl(40,50%,55%)]/10 border border-[hsl(40,50%,55%)]/30 flex items-center justify-center">
              <Check className="w-8 h-8 text-[hsl(40,50%,55%)]" />
            </div>
            <p className="text-[hsl(30,8%,50%)] text-sm font-sans" style={{ lineHeight: 1.9 }}>Thank you, {form.name || 'Guest'}! Your appointment has been reserved.</p>
            <div className="text-left space-y-2.5 p-5 border border-[hsl(30,6%,18%)] bg-[hsl(30,5%,11%)]">
              <p className="text-[10px] font-sans tracking-wider"><span className="text-[hsl(30,8%,45%)]">Service:</span> <span className="text-foreground">{selectedService}</span></p>
              <p className="text-[10px] font-sans tracking-wider"><span className="text-[hsl(30,8%,45%)]">Stylist:</span> <span className="text-foreground">{selectedStylist}</span></p>
              <p className="text-[10px] font-sans tracking-wider"><span className="text-[hsl(30,8%,45%)]">Date:</span> <span className="text-foreground">{monthName} {selectedDate}, {currentYear}</span></p>
              <p className="text-[10px] font-sans tracking-wider"><span className="text-[hsl(30,8%,45%)]">Time:</span> <span className="text-foreground">{selectedTime}</span></p>
            </div>
            <Button
              onClick={() => { setShowSuccess(false); onNavigate('home') }}
              className="bg-[hsl(40,50%,55%)] text-[hsl(30,8%,6%)] hover:bg-[hsl(40,60%,60%)] uppercase tracking-[0.15em] text-[10px] font-sans rounded-none w-full mt-4 transition-all duration-500 hover:shadow-[0_0_25px_hsl(40,50%,55%,0.25)]"
            >
              Back to Home
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
