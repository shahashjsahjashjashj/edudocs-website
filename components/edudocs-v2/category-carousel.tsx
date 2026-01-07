"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

interface CategoryCarouselProps {
  selectedCategory: string
  onCategorySelect: (category: string) => void
}

const categories = [
  { id: "kiberxavfsizlik", name: "kiberxavfsizlik" },
  { id: "mass-media", name: "Mass-Media" },
  { id: "axborot-texnologiyalari", name: "Axborotlashtirish va kutubxonashunoslik" },
  { id: "ona-tili", name: "Ona tili" },
  { id: "algebra", name: "Algebra" },
  { id: "adabiyot", name: "Adabiyot" },
  { id: "anatomiya", name: "Anatomiya" },
]

export function CategoryCarousel({ selectedCategory, onCategorySelect }: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="bg-white border-b border-gray-200 py-4">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-full bg-gray-900 text-white hover:bg-gray-800 hover:text-white"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div ref={scrollRef} className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategorySelect(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-primary hover:text-primary"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-full bg-gray-900 text-white hover:bg-gray-800 hover:text-white"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
