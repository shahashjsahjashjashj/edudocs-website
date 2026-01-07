"use client"

import { useState } from "react"
import { Search, ShoppingCart, Menu, X, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  onLogoClick: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedFileType: string
  onFileTypeChange: (type: string) => void
  priceRange: [number, number]
  onPriceRangeChange: (range: [number, number]) => void
  pagesRange: [number, number]
  onPagesRangeChange: (range: [number, number]) => void
}

export function Header({
  cartCount,
  onCartClick,
  onLogoClick,
  searchQuery,
  onSearchChange,
  selectedFileType,
  onFileTypeChange,
  priceRange,
  onPriceRangeChange,
  pagesRange,
  onPagesRangeChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="flex items-center gap-2 text-2xl font-bold"
            style={{ color: "#00C389" }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: "#00C389" }}
            >
              E
            </div>
            EduDocs
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-gray-700 hover:text-[#00C389] transition-colors">
              Katalog
            </a>
            <a href="#" className="text-gray-700 hover:text-[#00C389] transition-colors">
              Mahsulotlar
            </a>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center gap-2 flex-1 max-w-2xl mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Mahsulot qidirish..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filtrlar</SheetTitle>
                </SheetHeader>
                <div className="space-y-6 mt-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Fayl turi</label>
                    <Select value={selectedFileType} onValueChange={onFileTypeChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Barchasi</SelectItem>
                        <SelectItem value="docx">.docx</SelectItem>
                        <SelectItem value="doc">.doc</SelectItem>
                        <SelectItem value="pptx">.pptx</SelectItem>
                        <SelectItem value="ppt">.ppt</SelectItem>
                        <SelectItem value="pdf">.pdf</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Narx oralig'i: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} so'm
                    </label>
                    <div className="space-y-2">
                      <Input
                        type="range"
                        min="0"
                        max="25000"
                        step="1000"
                        value={priceRange[0]}
                        onChange={(e) => onPriceRangeChange([Number(e.target.value), priceRange[1]])}
                      />
                      <Input
                        type="range"
                        min="0"
                        max="25000"
                        step="1000"
                        value={priceRange[1]}
                        onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Sahifalar: {pagesRange[0]} - {pagesRange[1]}
                    </label>
                    <div className="space-y-2">
                      <Input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={pagesRange[0]}
                        onChange={(e) => onPagesRangeChange([Number(e.target.value), pagesRange[1]])}
                      />
                      <Input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={pagesRange[1]}
                        onChange={(e) => onPagesRangeChange([pagesRange[0], Number(e.target.value)])}
                      />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex items-center gap-2">
              Kirish
            </Button>
            <Button onClick={onCartClick} variant="outline" size="icon" className="relative bg-transparent">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
                  style={{ backgroundColor: "#00C389" }}
                >
                  {cartCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t">
            <Input
              type="text"
              placeholder="Qidirish..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full"
            />
            <nav className="flex flex-col gap-2">
              <a href="#" className="text-gray-700 hover:text-[#00C389] transition-colors py-2">
                Katalog
              </a>
              <a href="#" className="text-gray-700 hover:text-[#00C389] transition-colors py-2">
                Mahsulotlar
              </a>
              <a href="#" className="text-gray-700 hover:text-[#00C389] transition-colors py-2">
                Kirish
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
