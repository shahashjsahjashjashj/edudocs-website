"use client"

import { useState, useEffect } from "react"
import { Header } from "./header"
import { CategoryCarousel } from "./category-carousel"
import { ProductCard } from "./product-card"
import { ProductFilters, type FilterState } from "./product-filters"
import { Footer } from "./footer"
import { ChevronLeft, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "./cart-context"

interface CategoryListingPageProps {
  category: string
  onProductSelect: (productId: string) => void
  onBackToHome: () => void
  onCategorySelect?: (category: string) => void
}

const allProducts = [
  {
    id: "1",
    title: "Latifa xalq og'zaki ijodining mavzu jihatidan turlari",
    price: 15000,
    fileType: "PPTX",
    fileSize: "43.7 KB",
    pages: 14,
    views: 0,
    image: "/uzbek-folklore-presentation.jpg",
  },
  {
    id: "2",
    title: "MAVZU:MISSIONERLIK VA PROZELITIZMNING SIYOSIY-IJTIMOIY XAVFI",
    price: 15000,
    fileType: "PPTX",
    fileSize: "4.3 MB",
    pages: 13,
    views: 0,
    image: "/religious-studies-presentation.jpg",
  },
  {
    id: "3",
    title: "XIX asr nemis va ingliz romantizmi",
    price: 15000,
    fileType: "PPTX",
    fileSize: "431.8 KB",
    pages: 16,
    views: 0,
    image: "/romanticism-literature.jpg",
  },
  {
    id: "4",
    title: "Biopsiya o'zi nima?",
    price: 7300,
    fileType: "PPTX",
    fileSize: "6.4 MB",
    pages: 22,
    views: 0,
    image: "/medical-biopsy-diagram.jpg",
  },
  {
    id: "5",
    title: "Sleeping haqida 10 bet",
    price: 4000,
    fileType: "PPTX",
    fileSize: "1.5 MB",
    pages: 11,
    views: 0,
    image: "/sleep-science-presentation.jpg",
  },
  {
    id: "6",
    title: "QADIMGI TURKIY BITIKLAR O'RTA OSIVO...",
    price: 22000,
    fileType: "DOC",
    fileSize: "1.7 MB",
    pages: 68,
    views: 4,
    image: "/ancient-turkic-scripts.jpg",
  },
  {
    id: "7",
    title: "O'ZBEK QILALARIDA OTA-ONA VA...",
    price: 23000,
    fileType: "DOC",
    fileSize: "102.8 KB",
    pages: 81,
    views: 4,
    image: "/uzbek-proverbs-document.jpg",
  },
  {
    id: "8",
    title: "Korrupsiyaning jamiyat taraqiyotiga xavf va...",
    price: 25000,
    fileType: "DOC",
    fileSize: "587 KB",
    pages: 57,
    views: 4,
    image: "/corruption-research-paper.jpg",
  },
  {
    id: "9",
    title: "Buxoroda sovet hokimiyatining...",
    price: 25000,
    fileType: "DOC",
    fileSize: "326.5 KB",
    pages: 72,
    views: 4,
    image: "/soviet-history-bukhara.jpg",
  },
  {
    id: "10",
    title: "O'ZBEKISTONNING XALQARO ALOQALARI...",
    price: 20000,
    fileType: "PPT",
    fileSize: "2.4 MB",
    pages: 22,
    views: 4,
    image: "/uzbekistan-international-relations.jpg",
  },
]

export function CategoryListingPage({
  category,
  onProductSelect,
  onBackToHome,
  onCategorySelect,
}: CategoryListingPageProps) {
  const { searchQuery: globalSearchQuery, setSearchQuery: setGlobalSearchQuery } = useCart()
  const [searchQuery, setSearchQuery] = useState(globalSearchQuery)
  const [selectedCategory, setSelectedCategory] = useState(category)
  const [filters, setFilters] = useState<FilterState>({
    fileTypes: [],
    priceRange: [0, 100000],
    pageRange: [0, 100],
  })
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    setSelectedCategory(category)
  }, [category])

  useEffect(() => {
    setSearchQuery(globalSearchQuery)
  }, [globalSearchQuery])

  const filteredProducts = allProducts.filter((product) => {
    if (searchQuery && !product.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }

    if (filters.fileTypes.length > 0 && !filters.fileTypes.includes(product.fileType)) {
      return false
    }

    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false
    }

    if (product.pages < filters.pageRange[0] || product.pages > filters.pageRange[1]) {
      return false
    }

    return true
  })

  const getCategoryTitle = (cat: string) => {
    const titles: Record<string, string> = {
      taqdimotlar: "Taqdimotlar",
      "kurs-ishlari": "Kurs ishlari",
      "mustaqil-ishlar": "Mustaqil ishlar",
      "diplom-ishlari": "Diplom ishlari",
      "bitiruv-malakaviy": "Bitiruv malakaviy",
      "biznes-rejalar": "Biznes rejalar",
      "elektron-kitoblar": "Elektron kitoblar",
      statistika: "Statistika",
      "namunavi-hujjatlar": "Namunavi hujjatlar",
      maqola: "Maqola",
    }
    return titles[cat] || "Mahsulotlar"
  }

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    setIsFilterOpen(false)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setGlobalSearchQuery(value)
  }

  const handleCategoryChange = (newCategory: string) => {
    setSelectedCategory(newCategory)
    if (onCategorySelect) {
      onCategorySelect(newCategory)
    }
  }

  return (
    <>
      <Header onCategorySelect={onCategorySelect} />

      <main className="flex-1 bg-gray-50">
        <section className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-12">
          <div className="container mx-auto px-4">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Ortga</span>
            </button>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{getCategoryTitle(selectedCategory)}</h1>

            <div className="flex gap-3 max-w-3xl">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Qanday mahsulot izlamoqdasiz?"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-white"
                />
              </div>

              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button className="gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Filter
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Filtrlar</SheetTitle>
                  </SheetHeader>
                  <ProductFilters onFilterChange={handleFilterChange} />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </section>

        <CategoryCarousel selectedCategory={selectedCategory} onCategorySelect={handleCategoryChange} />

        <section className="py-8">
          <div className="container mx-auto px-4">
            <p className="text-sm text-gray-600 mb-6">{filteredProducts.length} ta mahsulot topildi</p>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onSelect={onProductSelect} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">Hech qanday mahsulot topilmadi</p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchQuery("")
                    setFilters({
                      fileTypes: [],
                      priceRange: [0, 100000],
                      pageRange: [0, 100],
                    })
                  }}
                >
                  Filtrlarni tozalash
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
