"use client"

import { Search, ShoppingCart, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "./cart-context"
import { Badge } from "@/components/ui/badge"
import { CartSheet } from "./cart-sheet"
import { CatalogModal } from "./catalog-modal"
import { useState } from "react"

interface HeaderProps {
  onCheckout?: () => void
  onAuthClick?: () => void
  onCategorySelect?: (category: string) => void
  user?: { name: string; email: string } | null
}

export function Header({ onCheckout, onAuthClick, onCategorySelect, user }: HeaderProps) {
  const { items, searchQuery, setSearchQuery } = useCart()
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCatalogOpen, setIsCatalogOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-900">EduDocs</span>
          </div>

          {/* Catalog Button */}
          <Button
            variant="outline"
            className="hidden md:flex items-center gap-2 bg-primary/10 border-primary/20 hover:bg-primary hover:text-white"
            onClick={() => setIsCatalogOpen(true)}
          >
            <Menu className="w-4 h-4" />
            Katalog
          </Button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Mahsulotlar va turkumlar izlash"
                className="pl-10 pr-4 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {totalItems}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={onAuthClick}>
              <User className="w-5 h-5" />
            </Button>
            {user ? (
              <span className="hidden md:inline text-sm text-gray-700 font-medium">{user.name}</span>
            ) : (
              <span className="hidden md:inline text-sm text-gray-700">Kirish</span>
            )}
          </div>
        </div>
      </div>

      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={onCheckout} />
      <CatalogModal
        isOpen={isCatalogOpen}
        onClose={() => setIsCatalogOpen(false)}
        onCategorySelect={onCategorySelect || (() => {})}
      />
    </header>
  )
}
