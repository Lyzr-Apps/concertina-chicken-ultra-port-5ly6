'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { FiShield, FiAward, FiUsers, FiCheck } from 'react-icons/fi'

const STATS = [
  { icon: FiAward, label: '25+ Years Experience' },
  { icon: FiShield, label: '10,000+ Units/Month' },
  { icon: FiUsers, label: '500+ Clients' },
  { icon: FiCheck, label: 'ISO 9001 Certified' },
]

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/20" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            style={{ lineHeight: 1.15 }}
          >
            Premium Wire Manufacturing Excellence
          </h1>
          <p
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
            style={{ lineHeight: 1.65, letterSpacing: '0.01em' }}
          >
            Leading manufacturer of concertina fencing wire and chicken mesh wire
            for industrial and security applications
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={() => scrollTo('#products')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              View Products
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo('#contact')}
              className="border-primary text-primary hover:bg-primary/10 px-8"
            >
              Request Quote
            </Button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-border/40 bg-card/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <stat.icon className="h-6 w-6 text-accent" />
              <span
                className="text-sm font-semibold text-foreground"
                style={{ letterSpacing: '0.01em' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
