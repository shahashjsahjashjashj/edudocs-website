"use client"

import {
  Presentation,
  BookOpen,
  FileText,
  GraduationCap,
  FileSpreadsheet,
  TrendingUp,
  Zap,
  BarChart3,
  Calculator,
  Pencil,
} from "lucide-react"

interface CategoryCardsProps {
  onCategorySelect: (category: string) => void
}

const categories = [
  {
    id: "taqdimotlar",
    name: "Taqdimotlar",
    icon: Presentation,
    gradient: "from-emerald-400 to-teal-500",
    iconBg: "bg-white/20",
  },
  {
    id: "kurs-ishlari",
    name: "Kurs ishlari",
    icon: BookOpen,
    gradient: "from-teal-400 to-cyan-500",
    iconBg: "bg-white/20",
  },
  {
    id: "mustaqil-ishlar",
    name: "Mustaqil ishlar",
    icon: FileText,
    gradient: "from-cyan-400 to-blue-500",
    iconBg: "bg-white/20",
  },
  {
    id: "diplom-ishlari",
    name: "Diplom ishlari",
    icon: GraduationCap,
    gradient: "from-blue-400 to-indigo-500",
    iconBg: "bg-white/20",
  },
  {
    id: "blankalar",
    name: "Blankalar",
    icon: FileSpreadsheet,
    gradient: "from-indigo-400 to-purple-500",
    iconBg: "bg-white/20",
  },
  {
    id: "biznes-rejalar",
    name: "Biznes rejalar",
    icon: TrendingUp,
    gradient: "from-purple-400 to-pink-500",
    iconBg: "bg-white/20",
  },
  {
    id: "elektron-kitoblar",
    name: "Elektron kitoblar",
    icon: Zap,
    gradient: "from-pink-400 to-rose-500",
    iconBg: "bg-white/20",
  },
  {
    id: "statistika",
    name: "Statistika",
    icon: BarChart3,
    gradient: "from-rose-400 to-orange-500",
    iconBg: "bg-white/20",
  },
  {
    id: "namunaviy-hujjatlar",
    name: "Namunaviy hujjatlar",
    icon: Calculator,
    gradient: "from-orange-400 to-emerald-500",
    iconBg: "bg-white/20",
  },
  {
    id: "maqola",
    name: "Maqola",
    icon: Pencil,
    gradient: "from-emerald-400 to-teal-500",
    iconBg: "bg-white/20",
  },
]

export function CategoryCards({ onCategorySelect }: CategoryCardsProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-7xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.id)}
                className="group relative overflow-hidden rounded-2xl p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl aspect-square"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}
                />

                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4 text-white">
                  <div className={`${category.iconBg} rounded-xl p-3 md:p-4 backdrop-blur-sm`}>
                    <Icon className="w-8 h-8 md:w-10 md:h-10" />
                  </div>
                  <h3 className="font-bold text-sm md:text-base text-center text-balance leading-tight">
                    {category.name}
                  </h3>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
