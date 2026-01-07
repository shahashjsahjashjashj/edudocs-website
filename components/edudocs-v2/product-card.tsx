"use client"

import type React from "react"

import { FileText, Eye, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "./cart-context"

interface Product {
  id: string
  title: string
  price: number
  fileType: string
  fileSize: string
  pages: number
  views: number
  image: string
}

interface ProductCardProps {
  product: Product
  onSelect: (productId: string) => void
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const { addItem } = useCart()

  const getFileTypeBadgeColor = (type: string) => {
    const colors: Record<string, string> = {
      PPTX: "bg-orange-500",
      DOC: "bg-red-500",
      DOCX: "bg-blue-600",
      PPT: "bg-orange-600",
      PDF: "bg-red-600",
    }
    return colors[type] || "bg-gray-500"
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      fileType: product.fileType,
    })
  }

  return (
    <div
      onClick={() => onSelect(product.id)}
      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* File Type Badge */}
        <Badge className={`absolute top-2 right-2 ${getFileTypeBadgeColor(product.fileType)} text-white font-bold`}>
          {product.fileType}
        </Badge>

        {/* Add to Cart Button */}
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 left-2 bg-white hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-sm text-gray-900 mb-3 line-clamp-2 leading-snug min-h-[40px]">
          {product.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            {product.fileSize}
          </span>
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            {product.pages}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {product.views}
          </span>
        </div>

        <div className="font-bold text-lg text-gray-900">{product.price.toLocaleString()} so'm</div>
      </div>
    </div>
  )
}
