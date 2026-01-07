"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal, FileText, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface CategoryPageProps {
  category: string
}

const SAMPLE_PRODUCTS = [
  {
    id: "1",
    title: "Latifa xalq og'zaki ijodining mavzu jihatidan turlari",
    price: 15000,
    fileSize: "43.7 KB",
    pages: 14,
    views: 0,
    fileType: "PPTX",
    image: "/images/image.png",
  },
  {
    id: "2",
    title: "MAVZU:MISSIONERLIK VA PROZELITIZMNING SIYOSIY-IJTIMQIY XAVFI",
    price: 15000,
    fileSize: "4.3 MB",
    pages: 13,
    views: 0,
    fileType: "PPTX",
    image: "/images/image.png",
  },
  {
    id: "3",
    title: "XIX asr nemis va ingliz romantizmi",
    price: 15000,
    fileSize: "431.8 KB",
    pages: 16,
    views: 0,
    fileType: "PPTX",
    image: "/images/image.png",
  },
  {
    id: "4",
    title: "Biopsiya",
    price: 7300,
    fileSize: "6.4 MB",
    pages: 22,
    views: 0,
    fileType: "PPTX",
    image: "/images/image.png",
  },
  {
    id: "5",
    title: "Sleeping haqida 10 bet",
    price: 4000,
    fileSize: "1.5 MB",
    pages: 11,
    views: 0,
    fileType: "PPTX",
    image: "/images/image.png",
  },
  {
    id: "6",
    title: "QADIMGI TURKIY BITIKLAR O'RTA OSIYO VA O'ZBEKISTON TARIXINI O'RGANISHDA",
    price: 22000,
    fileSize: "1.7 MB",
    pages: 68,
    views: 4,
    fileType: "DOC",
    image: "/images/image.png",
  },
  {
    id: "7",
    title: "O'ZBEK QILALARIDA OTA-ONA VA BOLALAR MUNOSABATI",
    price: 23000,
    fileSize: "102.8 KB",
    pages: 81,
    views: 4,
    fileType: "DOC",
    image: "/images/image.png",
  },
  {
    id: "8",
    title: "Korrupsiyanig ijamiyat taraqgiyotiga xavf va odam tashdigi",
    price: 25000,
    fileSize: "587 KB",
    pages: 67,
    views: 4,
    fileType: "DOC",
    image: "/images/image.png",
  },
  {
    id: "9",
    title: "Buxoroda sovet hokimiyatining....",
    price: 25000,
    fileSize: "326.5 KB",
    pages: 72,
    views: 4,
    fileType: "DOC",
    image: "/images/image.png",
  },
  {
    id: "10",
    title: "O'ZBEKISTONNING XALQARO ALOQALARI...",
    price: 20000,
    fileSize: "2.4 MB",
    pages: 22,
    views: 4,
    fileType: "PPT",
    image: "/images/image.png",
  },
]

const CATEGORIES = [
  "kiberxavfsizlik",
  "Mass-Media",
  "Axborot tashqirish va kutubxonashunoslik",
  "Ona tili",
  "Algebra",
  "Adabiyot",
  "Anatomiya",
]

export function CategoryPage({ category }: CategoryPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((product) => product.title.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5">
      {/* Hero Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-primary mb-8">{category}</h1>

          {/* Search and Filter */}
          <div className="max-w-3xl mx-auto flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Qanday mahsulot izlamoqdasiz?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-full border-2"
              />
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2 rounded-full px-6">
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">Filter</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Sub-categories */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
            <Button variant="outline" size="icon" className="shrink-0 rounded-full w-10 h-10 bg-primary/10">
              ←
            </Button>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={selectedSubCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedSubCategory(cat)}
                className="shrink-0 rounded-full"
              >
                {cat}
              </Button>
            ))}
            <Button variant="outline" size="icon" className="shrink-0 rounded-full w-10 h-10 bg-primary/10">
              →
            </Button>
          </div>
        </div>
      </section>

      {/* Products Count */}
      <div className="container mx-auto px-4 pb-6">
        <p className="text-sm text-primary font-medium">{filteredProducts.length * 100} ta mahsulot topildi</p>
      </div>

      {/* Products Grid */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 right-2 rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                  <Badge className="absolute bottom-2 right-2 bg-orange-500 hover:bg-orange-600">
                    {product.fileType}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium text-sm line-clamp-2 mb-3 min-h-[2.5rem]">{product.title}</h3>
                  <p className="text-lg font-bold text-primary mb-3">{product.price.toLocaleString()} so'm</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {product.fileSize}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {product.pages}
                    </span>
                    <span className="flex items-center gap-1">👁️ {product.views}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
