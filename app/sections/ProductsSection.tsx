'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FiEye, FiFileText } from 'react-icons/fi'

interface Product {
  id: number
  name: string
  category: string
  specs: string
  applications: string
  image: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'BTO-22 Concertina Razor Wire',
    category: 'concertina',
    specs: 'Blade: BTO-22 | Core Wire: 2.5mm | Coil Dia: 450mm | GI Coated',
    applications: 'Military bases, prisons, high-security perimeters',
    image: 'https://placehold.co/400x300/8B5E3C/FFFFFF?text=BTO-22+Razor+Wire',
  },
  {
    id: 2,
    name: 'BTO-30 Concertina Razor Wire',
    category: 'concertina',
    specs: 'Blade: BTO-30 | Core Wire: 2.5mm | Coil Dia: 500mm | SS 304',
    applications: 'Border fencing, industrial compounds, airports',
    image: 'https://placehold.co/400x300/8B5E3C/FFFFFF?text=BTO-30+Razor+Wire',
  },
  {
    id: 3,
    name: 'CBT-65 Concertina Wire Coil',
    category: 'concertina',
    specs: 'Blade: CBT-65 | Core Wire: 3.0mm | Coil Dia: 600mm | GI Heavy',
    applications: 'Highway barriers, defense installations',
    image: 'https://placehold.co/400x300/8B5E3C/FFFFFF?text=CBT-65+Wire+Coil',
  },
  {
    id: 4,
    name: 'Hexagonal Chicken Mesh - Light',
    category: 'chicken_mesh',
    specs: 'Mesh: 25mm | Wire: 0.7mm (22 gauge) | Width: 900mm | GI',
    applications: 'Poultry farming, garden fencing, small animal enclosures',
    image: 'https://placehold.co/400x300/C4973B/FFFFFF?text=Hex+Mesh+Light',
  },
  {
    id: 5,
    name: 'Hexagonal Chicken Mesh - Heavy',
    category: 'chicken_mesh',
    specs: 'Mesh: 40mm | Wire: 1.0mm (19 gauge) | Width: 1200mm | GI Heavy',
    applications: 'Industrial enclosures, plastering, slope protection',
    image: 'https://placehold.co/400x300/C4973B/FFFFFF?text=Hex+Mesh+Heavy',
  },
  {
    id: 6,
    name: 'PVC Coated Chicken Mesh',
    category: 'chicken_mesh',
    specs: 'Mesh: 30mm | Wire: 1.2mm | Width: 1000mm | PVC Green Coated',
    applications: 'Decorative fencing, garden partitions, landscaping',
    image: 'https://placehold.co/400x300/C4973B/FFFFFF?text=PVC+Coated+Mesh',
  },
]

const CATEGORIES = [
  { value: 'all', label: 'All Products' },
  { value: 'concertina', label: 'Concertina Wire' },
  { value: 'chicken_mesh', label: 'Chicken Mesh Wire' },
]

function parseSpecs(specs: string): { label: string; value: string }[] {
  return specs.split(' | ').map((s) => {
    const parts = s.split(': ')
    return { label: parts[0] ?? s, value: parts[1] ?? '' }
  })
}

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filtered =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  const scrollToContact = (productName?: string) => {
    setSelectedProduct(null)
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="products" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Our Products
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground" style={{ lineHeight: 1.65 }}>
            Industrial-grade wire products engineered for durability and performance
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="bg-muted">
              {CATEGORIES.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value} className="text-sm">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden border border-border/60 bg-card shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="font-serif text-lg leading-snug">
                    {product.name}
                  </CardTitle>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {product.category === 'concertina' ? 'Concertina' : 'Mesh'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground" style={{ lineHeight: 1.65 }}>
                  {product.specs}
                </p>
                <p className="text-sm text-foreground/80" style={{ lineHeight: 1.65 }}>
                  <span className="font-medium">Applications:</span> {product.applications}
                </p>
                <div className="flex gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-primary/40 text-primary hover:bg-primary/10"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <FiEye className="mr-1.5 h-3.5 w-3.5" /> View Details
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => scrollToContact(product.name)}
                  >
                    <FiFileText className="mr-1.5 h-3.5 w-3.5" /> Request Quote
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-lg bg-card sm:max-w-xl">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                  {selectedProduct.name}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">Specifications</h4>
                  <div className="overflow-hidden rounded-lg border border-border/60">
                    {parseSpecs(selectedProduct.specs).map((spec, i) => (
                      <div
                        key={i}
                        className={`flex justify-between px-4 py-2.5 text-sm ${i % 2 === 0 ? 'bg-muted/50' : 'bg-card'}`}
                      >
                        <span className="font-medium text-foreground">{spec.label}</span>
                        <span className="text-muted-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-foreground">Applications</h4>
                  <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.65 }}>
                    {selectedProduct.applications}
                  </p>
                </div>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => scrollToContact(selectedProduct.name)}
                >
                  Request Quote for {selectedProduct.name}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
