"use client"

import { BookOpen, Users, Star } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: BookOpen,
      count: "10,000+",
      label: "Tayyor Mahsulot",
      gradient: "from-emerald-400 to-teal-500",
    },
    {
      icon: Users,
      count: "5,000+",
      label: "Mutaxassis",
      gradient: "from-blue-400 to-indigo-500",
    },
    {
      icon: Star,
      count: "50,000+",
      label: "Qoniqi Mijoz",
      gradient: "from-purple-400 to-pink-500",
    },
  ]

  return (
    <section className="py-12 bg-gradient-to-b from-teal-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col items-center gap-3">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600">{stat.count}</div>
                    <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
