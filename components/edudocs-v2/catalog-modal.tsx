"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  BookOpen,
  FileText,
  Presentation,
  Briefcase,
  Book,
  BarChart3,
  FileEdit,
  File,
  GraduationCap,
  FileSearch,
  ScrollText,
  FlaskConical,
  FolderOpen,
  Lightbulb,
  ClipboardList,
} from "lucide-react"

interface CatalogModalProps {
  isOpen: boolean
  onClose: () => void
  onCategorySelect: (category: string) => void
}

export function CatalogModal({ isOpen, onClose, onCategorySelect }: CatalogModalProps) {
  const allCategories = [
    { name: "Taqdimotlar", slug: "taqdimotlar", icon: Presentation },
    { name: "Kurs ishlari", slug: "kurs-ishlari", icon: BookOpen },
    { name: "Mustaqil ishlar", slug: "mustaqil-ishlar", icon: FileText },
    { name: "Diplom ishlari", slug: "diplom-ishlari", icon: GraduationCap },
    { name: "Blankalar", slug: "blankalar", icon: File },
    { name: "Biznes rejalar", slug: "biznes-rejalar", icon: Briefcase },
    { name: "Elektron kitoblar", slug: "elektron-kitoblar", icon: Book },
    { name: "Statistika", slug: "statistika", icon: BarChart3 },
    { name: "Maqola", slug: "maqola", icon: FileEdit },
    { name: "Loyihalar", slug: "loyihalar", icon: FolderOpen },
    { name: "Ijodiy Ishlar", slug: "ijodiy-ishlar", icon: Lightbulb },
    { name: "Amaliy ishlar", slug: "amaliy-ishlar", icon: ClipboardList },
    { name: "Namunaviy hujjatlar", slug: "namunaviy-hujjatlar", icon: FileText },
    { name: "O'quv qo'llanmalar", slug: "oquv-qollanmalar", icon: BookOpen },
    { name: "Dars ishlanmalar", slug: "dars-ishlanmalar", icon: FileText },
    { name: "Testlar", slug: "testlar", icon: ClipboardList },
    { name: "Referatlar", slug: "referatlar", icon: ScrollText },
    { name: "Dissertatsiya ishlari", slug: "dissertatsiya-ishlari", icon: FileSearch },
    { name: "Labaratoriya Ishlari", slug: "labaratoriya-ishlari", icon: FlaskConical },
  ]

  const handleCategoryClick = (slug: string) => {
    onCategorySelect(slug)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Ilmiy ishlar
            <span className="text-sm text-gray-500 ml-2 font-normal">{allCategories.length} ta kategoriya</span>
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-4">
          {allCategories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.slug}
                onClick={() => handleCategoryClick(category.slug)}
                className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary hover:bg-teal-50 transition-all duration-200 text-left group"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Icon className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary flex-1">
                  {category.name}
                </span>
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
