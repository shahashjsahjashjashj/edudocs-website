"use client"

import type React from "react"

import { useState } from "react"
import { useCart } from "./cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { X, CreditCard, ShieldCheck, Zap, BadgeCheck } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, totalPrice, clearCart, addPurchasedProducts } = useCart()
  const [paymentMethod, setPaymentMethod] = useState<"uzcard" | "click" | "payme">("uzcard")
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const serviceFee = Math.round(totalPrice * 0.1)
  const finalTotal = totalPrice + serviceFee

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "")
    const chunks = cleaned.match(/.{1,4}/g)
    return chunks ? chunks.join(" ") : cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "")
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value))
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4)
    }
    if (value.length <= 5) {
      setExpiryDate(value)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    const purchaseDate = new Date().toLocaleDateString("uz-UZ")
    const purchases = items.map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      fileType: item.fileType,
      purchaseDate,
    }))
    addPurchasedProducts(purchases)

    alert("To'lov muvaffaqiyatli amalga oshirildi!")
    clearCart()
    setIsProcessing(false)
    onClose()
  }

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between z-10">
          <div>
            <DialogTitle className="text-2xl font-bold">
              To'lov{" "}
              <Badge variant="secondary" className="ml-2">
                {items.length} ta
              </Badge>
            </DialogTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-5 gap-6 p-6">
          {/* Left Column - Order Items */}
          <div className="md:col-span-2 space-y-4">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-gray-500">{items.length} ta mahsulot</h3>
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 border rounded-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center shrink-0">
                    <Badge className={`${getFileTypeBadgeColor(item.fileType)} text-white text-xs`}>
                      {item.fileType}
                    </Badge>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium line-clamp-2 mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500 mb-1">.{item.fileType.toLowerCase()}</p>
                    <p className="text-sm font-bold text-primary">{item.price.toLocaleString()} so'm</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Sayt xizmati haqi uchun:</span>
                <span className="font-semibold">{serviceFee.toLocaleString()} so'm (10 %)</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="font-semibold">Jami narx</span>
                <span className="text-2xl font-bold text-primary">{finalTotal.toLocaleString()} so'm</span>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Payment Method Selection */}
              <div>
                <h3 className="font-semibold mb-3">{items.length} ta mahsulot</h3>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(v: any) => setPaymentMethod(v)}
                  className="grid grid-cols-3 gap-3"
                >
                  <div
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === "uzcard"
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("uzcard")}
                  >
                    <RadioGroupItem value="uzcard" id="uzcard" className="sr-only" />
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-2">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <Label htmlFor="uzcard" className="font-semibold text-sm cursor-pointer">
                      U
                    </Label>
                  </div>

                  <div
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === "click"
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("click")}
                  >
                    <RadioGroupItem value="click" id="click" className="sr-only" />
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-white font-bold text-xs">CLICK</span>
                    </div>
                    <Label htmlFor="click" className="font-semibold text-sm cursor-pointer">
                      click
                    </Label>
                  </div>

                  <div
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === "payme"
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("payme")}
                  >
                    <RadioGroupItem value="payme" id="payme" className="sr-only" />
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-400 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-white font-bold text-xs">Payme</span>
                    </div>
                    <Label htmlFor="payme" className="font-semibold text-sm cursor-pointer">
                      Payme
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Card Details */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber" className="text-sm font-medium">
                    Karta raqami
                  </Label>
                  <Input
                    id="cardNumber"
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="mt-1.5"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="expiry" className="text-sm font-medium">
                    Amal qilish muddati
                  </Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={handleExpiryChange}
                    className="mt-1.5"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Qayta ishlanmoqda..." : "Karta orqali to'lash"}
                </Button>

                <p className="text-xs text-center text-gray-500">
                  To'lov xavfsiz va shifrlangan SSL protokol orqali amalga oshiriladi
                </p>
              </div>

              {/* Security Features */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
                    <ShieldCheck className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-xs font-medium">Xavfsiz</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-xs font-medium">Tez</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-2">
                    <BadgeCheck className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-xs font-medium">Ishonchli</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
