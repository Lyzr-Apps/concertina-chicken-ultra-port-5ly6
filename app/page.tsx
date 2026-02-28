'use client'

import React from 'react'
import Navigation from './sections/Navigation'
import HeroSection from './sections/HeroSection'
import ProductsSection from './sections/ProductsSection'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import ChatWidget from './sections/ChatWidget'
import FooterSection from './sections/FooterSection'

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
        <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
          <div className="max-w-md p-8 text-center">
            <h2 className="mb-2 text-xl font-semibold">Something went wrong</h2>
            <p className="mb-4 text-sm text-muted-foreground">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function Page() {
  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-background text-foreground">
        <Navigation />
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <ContactSection />
        <FooterSection />
        <ChatWidget />
      </main>
    </ErrorBoundary>
  )
}
