"use client"

import { Search, ShoppingCart, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface HeaderProps {
  onLogoClick: () => void
}

export function Header({ onLogoClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <button onClick={onLogoClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-2xl">📚</span>
            </div>
            <span className="font-bold text-lg hidden sm:block">Ilmiy ish</span>
          </button>

          {/* Katalog Button */}
          <Button variant="outline" className="gap-2 text-primary border-primary hover:bg-primary/10 bg-transparent">
            <Menu className="w-4 h-4" />
            <span className="hidden sm:inline">Katalog</span>
          </Button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Mahsulotlar va turkumlar izlash" className="pl-10 pr-4" />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-primary text-white">
                1
              </Badge>
            </Button>
            <Button variant="ghost" className="gap-2">
              <User className="w-5 h-5" />
              <span className="hidden md:inline">Kirish</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
