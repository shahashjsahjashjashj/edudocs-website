"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "./header"
import { Footer } from "./footer"
import { useCart } from "./cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, CreditCard, Smartphone } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface CheckoutPageProps {
  onBackToCart: () => void
}

export function CheckoutPage({ onBackToCart }: CheckoutPageProps) {
  const { items, totalPrice, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState<"card" | "payme">("card")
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

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("To'lov muvaffaqiyatli amalga oshirildi! Mahsulotlar yuklab olish sahifasiga o'tkazildi.")
    clearCart()
    setIsProcessing(false)
    onBackToCart()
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
    <>
      <Header />

      <main className="flex-1 bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={onBackToCart}
            className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Ortga qaytish</span>
          </button>

          <h1 className="text-3xl font-bold text-gray-900 mb-8">To'lov</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Aloqa ma'lumotlari</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email manzil</Label>
                    <Input id="email" type="email" placeholder="example@email.com" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefon raqam</Label>
                    <Input id="phone" type="tel" placeholder="+998 90 123 45 67" required />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>To'lov usuli</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as "card" | "payme")}>
                      <div className="space-y-3">
                        <div
                          className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                            paymentMethod === "card" ? "border-primary bg-primary/5" : "border-gray-200"
                          }`}
                          onClick={() => setPaymentMethod("card")}
                        >
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-3">
                            <CreditCard className="w-5 h-5" />
                            <div>
                              <div className="font-semibold">Uzcard / Humo</div>
                              <div className="text-xs text-gray-500">Plastik karta orqali to'lash</div>
                            </div>
                          </Label>
                        </div>

                        <div
                          className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                            paymentMethod === "payme" ? "border-primary bg-primary/5" : "border-gray-200"
                          }`}
                          onClick={() => setPaymentMethod("payme")}
                        >
                          <RadioGroupItem value="payme" id="payme" />
                          <Label htmlFor="payme" className="flex-1 cursor-pointer flex items-center gap-3">
                            <Smartphone className="w-5 h-5" />
                            <div>
                              <div className="font-semibold">Payme</div>
                              <div className="text-xs text-gray-500">Payme orqali to'lash</div>
                            </div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>

                    {/* Card Details */}
                    {paymentMethod === "card" && (
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label htmlFor="cardNumber">Karta raqami</Label>
                          <Input
                            id="cardNumber"
                            placeholder="0000 0000 0000 0000"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry">Amal qilish muddati</Label>
                            <Input
                              id="expiry"
                              placeholder="MM/YY"
                              value={expiryDate}
                              onChange={handleExpiryChange}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" type="password" placeholder="***" maxLength={3} required />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="cardName">Karta egasining ismi</Label>
                          <Input id="cardName" placeholder="FIRSTNAME LASTNAME" required />
                        </div>
                      </div>
                    )}

                    {paymentMethod === "payme" && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-900">
                          To'lovni tasdiqlash tugmasini bosganingizdan so'ng Payme ilovasiga yo'naltirilasiz.
                        </p>
                      </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" disabled={isProcessing}>
                      {isProcessing ? "Qayta ishlanmoqda..." : `${finalTotal.toLocaleString()} so'm to'lash`}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Buyurtma</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3 pb-3 border-b last:border-0">
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="text-sm font-medium line-clamp-2 leading-snug">{item.title}</h3>
                            <Badge className={`${getFileTypeBadgeColor(item.fileType)} text-white text-xs shrink-0`}>
                              {item.fileType}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Miqdor: {item.quantity}</span>
                            <span className="font-semibold text-sm">
                              {(item.price * item.quantity).toLocaleString()} so'm
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mahsulotlar:</span>
                      <span className="font-semibold">{totalPrice.toLocaleString()} so'm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Xizmat to'lovi (10%):</span>
                      <span className="font-semibold">{serviceFee.toLocaleString()} so'm</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg">Jami:</span>
                    <span className="font-bold text-2xl text-primary">{finalTotal.toLocaleString()} so'm</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
