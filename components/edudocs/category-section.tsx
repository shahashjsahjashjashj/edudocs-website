"use client"

import { Button } from "@/components/ui/button"

const CATEGORIES = ["Barchasi", "Diplom ishlari", "Amaliy ishlar", "Mustaqil ishlar", "Taqdimotlar", "Referatlar"]

interface CategorySectionProps {
  selectedCategory: string
  onCategorySelect: (category: string) => void
}

export function CategorySection({ selectedCategory, onCategorySelect }: CategorySectionProps) {
  return (
    <section className="bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6">Turkumlar</h2>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              onClick={() => onCategorySelect(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              className={selectedCategory === category ? "bg-[#00C389] hover:bg-[#00b37a] text-white" : ""}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
