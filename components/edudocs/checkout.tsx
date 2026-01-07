"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Shield, Zap, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { CartItem } from "@/types/edudocs"

interface CheckoutProps {
  items: CartItem[]
  totalPrice: number
  serviceFee: number
  finalTotal: number
  onBack: () => void
  onPaymentSuccess: () => void
}

export function Checkout({ items, totalPrice, serviceFee, finalTotal, onBack, onPaymentSuccess }: CheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState("uzcard")
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = () => {
    if (!cardNumber || !expiryDate) {
      alert("Iltimos, barcha maydonlarni to'ldiring")
      return
    }

    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      alert("To'lov muvaffaqiyatli amalga oshirildi!")
      onPaymentSuccess()
    }, 2000)
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button onClick={onBack} variant="ghost" className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Orqaga
        </Button>

        <h1 className="text-3xl font-bold mb-8">To'lov</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>To'lov usulini tanlang</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <RadioGroupItem value="uzcard" id="uzcard" />
                    <Label htmlFor="uzcard" className="flex-1 cursor-pointer">
                      Uzcard / Humo
                    </Label>
                    <CreditCard className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <RadioGroupItem value="payme" id="payme" />
                    <Label htmlFor="payme" className="flex-1 cursor-pointer">
                      Payme
                    </Label>
                    <div className="text-[#00C389] font-bold">payme</div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Karta ma'lumotlari</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Karta raqami *</Label>
                  <Input
                    id="cardNumber"
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\s/g, "")
                      if (value.length <= 16 && /^\d*$/.test(value)) {
                        setCardNumber(value.replace(/(\d{4})/g, "$1 ").trim())
                      }
                    }}
                    maxLength={19}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Amal qilish muddati *</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, "")
                        if (value.length >= 2) {
                          value = value.slice(0, 2) + "/" + value.slice(2, 4)
                        }
                        setExpiryDate(value)
                      }}
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV (ixtiyoriy)</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      type="password"
                      value={cvv}
                      onChange={(e) => {
                        const value = e.target.value
                        if (value.length <= 3 && /^\d*$/.test(value)) {
                          setCvv(value)
                        }
                      }}
                      maxLength={3}
                    />
                  </div>
                </div>
                <div className="flex items-start gap-2 p-4 bg-green-50 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-green-900">Xavfsiz to'lov</p>
                    <p className="text-green-700">Sizning ma'lumotlaringiz SSL shifrlash bilan himoyalangan</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-[#00C389] hover:bg-[#00b37a] text-white text-lg py-6"
                >
                  {isProcessing ? "Qayta ishlanmoqda..." : <>{finalTotal.toLocaleString()} so'm to'lash</>}
                </Button>
              </CardFooter>
            </Card>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2" style={{ color: "#00C389" }} />
                  <p className="font-semibold">Xavfsiz</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2" style={{ color: "#00C389" }} />
                  <p className="font-semibold">Tez</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Award className="w-8 h-8 mx-auto mb-2" style={{ color: "#00C389" }} />
                  <p className="font-semibold">Ishonchli</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Buyurtma tafsilotlari</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="flex-1 line-clamp-1">{item.product.title}</span>
                      <span className="font-medium ml-2">
                        {(item.product.price * item.quantity).toLocaleString()} so'm
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 space-y-2">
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
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
