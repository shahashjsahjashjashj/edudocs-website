"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useCart } from "./cart-context"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface CartSheetProps {
  isOpen: boolean
  onClose: () => void
  onCheckout?: () => void
}

export function CartSheet({ isOpen, onClose, onCheckout }: CartSheetProps) {
  const { items, removeItem, updateQuantity, totalPrice } = useCart()

  const serviceFee = Math.round(totalPrice * 0.1)
  const finalTotal = totalPrice + serviceFee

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

  const handleCheckout = () => {
    onClose()
    if (onCheckout) {
      onCheckout()
    }
  }

  if (items.length === 0) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="w-full sm:max-w-lg flex flex-col">
          <SheetHeader>
            <SheetTitle>Savat</SheetTitle>
          </SheetHeader>

          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Savat bo'sh</h3>
            <p className="text-gray-600 text-sm mb-6">Hali hech narsa qo'shilmagan</p>
            <Button onClick={onClose}>Xarid qilishni boshlash</Button>
          </div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle>Savat ({items.length} mahsulot)</SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-4 py-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-sm leading-snug line-clamp-2">{item.title}</h3>
                      <Badge className={`${getFileTypeBadgeColor(item.fileType)} text-white text-xs shrink-0`}>
                        {item.fileType}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="font-bold text-lg text-gray-900">{item.price.toLocaleString()} so'm</div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="border-t pt-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Mahsulotlar soni:</span>
              <span className="font-semibold">{items.length} ta</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Xizmat haqi uchun:</span>
              <span className="font-semibold">{serviceFee.toLocaleString()} so'm (10 %)</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="font-semibold">Jami narx</span>
              <span className="font-bold text-xl text-primary">{finalTotal.toLocaleString()} so'm</span>
            </div>
          </div>

          <Button className="w-full" size="lg" onClick={handleCheckout}>
            To'lovga o'tish
          </Button>

          <p className="text-xs text-center text-gray-500">To'lov xavfsiz va shifrlangan</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
