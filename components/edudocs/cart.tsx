"use client"

import { Trash2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { CartItem } from "@/types/edudocs"

interface CartProps {
  items: CartItem[]
  onUpdateQuantity: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
  totalPrice: number
  serviceFee: number
  finalTotal: number
  onContinueShopping: () => void
  onProceedToCheckout: () => void
}

export function Cart({
  items,
  onUpdateQuantity,
  onRemove,
  totalPrice,
  serviceFee,
  finalTotal,
  onContinueShopping,
  onProceedToCheckout,
}: CartProps) {
  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="flex flex-col items-center py-12">
            <ShoppingBag className="w-24 h-24 text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Savat bo'sh</h2>
            <p className="text-gray-600 text-center mb-6">Hozircha savatga mahsulot qo'shilmagan</p>
            <Button onClick={onContinueShopping} className="bg-[#00C389] hover:bg-[#00b37a] text-white">
              Xaridni boshlash
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Savat</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.product.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{item.product.title}</h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Fayl turi: {item.product.fileType.toUpperCase()}</p>
                        <p>Hajmi: {item.product.size}</p>
                        <p className="text-xl font-bold mt-2" style={{ color: "#00C389" }}>
                          {item.product.price.toLocaleString()} so'm
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemove(item.product.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        >
                          -
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => onUpdateQuantity(item.product.id, Number.parseInt(e.target.value) || 1)}
                          className="w-16 text-center"
                          min="1"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Jami</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Mahsulotlar:</span>
                  <span className="font-semibold">{totalPrice.toLocaleString()} so'm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Xizmat haqi (10%):</span>
                  <span className="font-semibold">{serviceFee.toLocaleString()} so'm</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg">
                  <span className="font-bold">Jami:</span>
                  <span className="font-bold" style={{ color: "#00C389" }}>
                    {finalTotal.toLocaleString()} so'm
                  </span>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button onClick={onProceedToCheckout} className="w-full bg-[#00C389] hover:bg-[#00b37a] text-white">
                  To'lovga o'tish
                </Button>
                <Button onClick={onContinueShopping} variant="outline" className="w-full bg-transparent">
                  Xaridni davom ettirish
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
