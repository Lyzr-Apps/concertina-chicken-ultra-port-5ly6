'use client'

import React from 'react'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function FooterSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-serif text-lg font-bold tracking-wide">ConcertWire Pro</h3>
            <p className="mt-3 text-sm text-background/70" style={{ lineHeight: 1.65 }}>
              Leading manufacturer of premium concertina fencing wire and chicken mesh wire
              products. Serving the defense, agriculture, and construction sectors with
              quality-assured wire solutions since 1999.
            </p>
          </div>

          <div>
            <h4 className="font-semibold tracking-wide">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold tracking-wide">Contact</h4>
            <ul className="mt-3 space-y-3">
              <li className="flex items-center gap-2 text-sm text-background/70">
                <FiPhone className="h-4 w-4 shrink-0" />
                +91-XXXX-XXXXXX
              </li>
              <li className="flex items-center gap-2 text-sm text-background/70">
                <FiMail className="h-4 w-4 shrink-0" />
                sales@concertwire.com
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0" />
                Manufacturing Unit, Industrial Area, India
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-background/50 sm:px-6 lg:px-8">
          &copy; 2025 ConcertWire Pro. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
