"use client"

import { Header } from "./header"
import { HeroSection } from "./hero-section"
import { StatsSection } from "./stats-section"
import { CategoryCards } from "./category-cards"
import { Footer } from "./footer"

interface HomePageProps {
  onCategorySelect: (category: string) => void
  onCheckout?: () => void
  onAuthClick?: () => void
  user?: { name: string; email: string } | null
}

export function HomePage({ onCategorySelect, onCheckout, onAuthClick, user }: HomePageProps) {
  return (
    <>
      <Header onCheckout={onCheckout} onAuthClick={onAuthClick} onCategorySelect={onCategorySelect} user={user} />
      <main className="flex-1">
        <HeroSection />
        <CategoryCards onCategorySelect={onCategorySelect} />
        <StatsSection />
      </main>
      <Footer />
    </>
  )
}
