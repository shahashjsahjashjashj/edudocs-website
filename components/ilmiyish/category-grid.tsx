"use client"

import {
  BookOpen,
  FileText,
  PenTool,
  Award,
  ScrollText,
  TrendingUp,
  Zap,
  BarChart,
  FileCheck,
  Edit3,
} from "lucide-react"

interface CategoryGridProps {
  onCategorySelect: (category: string) => void
}

const CATEGORIES = [
  {
    id: "taqdimotlar",
    name: "Taqdimotlar",
    icon: BookOpen,
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    id: "kurs-ishlari",
    name: "Kurs ishlari",
    icon: FileText,
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "mustaqil-ishlar",
    name: "Mustaqil ishlar",
    icon: PenTool,
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "diplom-ishlari",
    name: "Diplom ishlari",
    icon: Award,
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: "bitiruklar",
    name: "Bitiruklar",
    icon: ScrollText,
    gradient: "from-indigo-400 to-purple-500",
  },
  {
    id: "biznes-rejalar",
    name: "Biznes rejalar",
    icon: TrendingUp,
    gradient: "from-purple-400 to-pink-500",
  },
  {
    id: "elektron-kitoblar",
    name: "Elektron kitoblar",
    icon: Zap,
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "statistika",
    name: "Statistika",
    icon: BarChart,
    gradient: "from-rose-400 to-orange-500",
  },
  {
    id: "namunavi-hujjatlar",
    name: "Namunavi hujjatlar",
    icon: FileCheck,
    gradient: "from-teal-400 to-emerald-500",
  },
  {
    id: "maqola",
    name: "Maqola",
    icon: Edit3,
    gradient: "from-cyan-400 to-teal-500",
  },
]

export function CategoryGrid({ onCategorySelect }: CategoryGridProps) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.name)}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.gradient} p-8 md:p-10 aspect-square flex flex-col items-center justify-center gap-4 hover:scale-105 hover:shadow-2xl transition-all duration-300`}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-bold text-center text-sm md:text-base leading-tight">{category.name}</h3>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
