"use client"

import { FileText, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import type { Product } from "@/types/edudocs"

interface ProductGridProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  searchQuery: string
}

const FILE_TYPE_ICONS: Record<string, { color: string; label: string }> = {
  docx: { color: "#2B579A", label: "DOCX" },
  doc: { color: "#2B579A", label: "DOC" },
  pptx: { color: "#D24726", label: "PPTX" },
  ppt: { color: "#D24726", label: "PPT" },
  pdf: { color: "#FF0000", label: "PDF" },
}

export function ProductGrid({ products, onAddToCart, searchQuery }: ProductGridProps) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            {products.length} ta mahsulot topildi
            {searchQuery && <span className="text-gray-500 ml-2">"{searchQuery}" uchun</span>}
          </h2>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Mahsulot topilmadi</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xs font-semibold"
                      style={{ backgroundColor: FILE_TYPE_ICONS[product.fileType].color }}
                    >
                      <FileText className="w-6 h-6" />
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded"
                      style={{ backgroundColor: FILE_TYPE_ICONS[product.fileType].color, color: "white" }}
                    >
                      {FILE_TYPE_ICONS[product.fileType].label}
                    </span>
                  </div>
                  <h3 className="font-semibold mt-3 line-clamp-2 text-balance">{product.title}</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Hajmi:</span>
                      <span className="font-medium">{product.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sahifalar:</span>
                      <span className="font-medium">{product.pages}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{product.rating}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="text-2xl font-bold" style={{ color: "#00C389" }}>
                      {product.price.toLocaleString()}
                    </span>
                    <span className="text-gray-600 ml-1">so'm</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => onAddToCart(product)}
                    className="w-full bg-[#00C389] hover:bg-[#00b37a] text-white"
                  >
                    Savatga qo'shish
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
