'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  FiSettings,
  FiCheckCircle,
  FiPackage,
  FiTruck,
  FiUsers,
  FiHeadphones,
} from 'react-icons/fi'

const CAPABILITIES = [
  { icon: FiSettings, title: 'Modern Machinery', desc: 'State-of-the-art manufacturing equipment for precision wire production' },
  { icon: FiCheckCircle, title: 'Quality Testing', desc: 'Rigorous multi-stage testing ensuring every product meets international standards' },
  { icon: FiPackage, title: 'Custom Orders', desc: 'Tailored specifications to meet unique project requirements and dimensions' },
  { icon: FiTruck, title: 'Fast Delivery', desc: 'Nationwide logistics network ensuring timely delivery to your doorstep' },
  { icon: FiUsers, title: 'Expert Team', desc: 'Experienced engineers and technicians with decades of wire manufacturing expertise' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Round-the-clock technical and sales support for all your queries' },
]

const CERTS = ['ISO 9001:2015', 'BIS Certified', 'Industry Association Member']

export default function AboutSection() {
  return (
    <section id="about" className="bg-card/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            About ConcertWire Pro
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-3xl">
          <div className="relative rounded-lg border-l-4 border-primary bg-card p-6 shadow-sm">
            <p className="text-foreground/90" style={{ lineHeight: 1.65, letterSpacing: '0.01em' }}>
              With over 25 years of manufacturing excellence, ConcertWire Pro has established
              itself as a trusted name in the wire fencing industry. Our facility is equipped
              with modern automated production lines, producing over 10,000 units monthly.
              We serve clients across defense, agriculture, construction, and infrastructure
              sectors with a commitment to uncompromising quality and timely delivery.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-8 text-center font-serif text-xl font-semibold text-foreground">
            Manufacturing Capabilities
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <Card
                key={cap.title}
                className="border border-border/40 bg-card shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <cap.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground" style={{ letterSpacing: '0.01em' }}>
                      {cap.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground" style={{ lineHeight: 1.65 }}>
                      {cap.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <h3 className="mb-5 font-serif text-xl font-semibold text-foreground">
            Certifications & Trust
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CERTS.map((cert) => (
              <Badge
                key={cert}
                variant="outline"
                className="border-primary/40 px-4 py-2 text-sm font-medium text-primary"
              >
                <FiCheckCircle className="mr-2 h-4 w-4" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
