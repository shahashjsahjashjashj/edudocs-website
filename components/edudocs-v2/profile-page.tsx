"use client"

import { Header } from "./header"
import { Footer } from "./footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download, FileText, ShoppingBag, Settings, LogOut, User, Mail, Phone, Lock, Bell } from "lucide-react"
import { useCart } from "./cart-context"
import { useState } from "react"

interface ProfilePageProps {
  user: { name: string; email: string }
  onLogout: () => void
  onBack: () => void
}

export function ProfilePage({ user, onLogout, onBack }: ProfilePageProps) {
  const { purchasedProducts } = useCart()
  const [editMode, setEditMode] = useState(false)
  const [userName, setUserName] = useState(user.name)
  const [userEmail, setUserEmail] = useState(user.email)
  const [userPhone, setUserPhone] = useState("+998 90 123 45 67")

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
          <div className="max-w-5xl mx-auto">
            {/* Profile Header */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="text-2xl bg-primary text-white">{userName[0]}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{userName}</h1>
                    <p className="text-gray-600 mb-4">{userEmail}</p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-gray-400" />
                        <span>
                          <span className="font-semibold">{purchasedProducts.length}</span> ta xarid
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span>A'zo: 2024 yildan</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="bg-transparent">
                      <Settings className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" onClick={onLogout} className="gap-2 bg-transparent">
                      <LogOut className="w-4 h-4" />
                      Chiqish
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="purchases">
              <TabsList>
                <TabsTrigger value="purchases">Xaridlarim</TabsTrigger>
                <TabsTrigger value="favorites">Sevimlilar</TabsTrigger>
                <TabsTrigger value="settings">Sozlamalar</TabsTrigger>
              </TabsList>

              {/* Purchases */}
              <TabsContent value="purchases" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sotib olingan mahsulotlar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {purchasedProducts.length === 0 ? (
                      <div className="text-center py-12">
                        <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Sotib olingan mahsulotlar yo'q</h3>
                        <p className="text-gray-500 mb-4">Siz hali hech narsa xarid qilmadingiz</p>
                        <Button onClick={onBack}>Mahsulotlarni ko'rish</Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {purchasedProducts.map((product) => (
                          <div
                            key={product.id}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex-1">
                              <div className="flex items-start gap-2 mb-2">
                                <h3 className="font-semibold text-sm leading-snug">{product.title}</h3>
                                <Badge
                                  className={`${getFileTypeBadgeColor(product.fileType)} text-white text-xs shrink-0`}
                                >
                                  {product.fileType}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{product.price.toLocaleString()} so'm</span>
                                <span>•</span>
                                <span>{product.purchaseDate}</span>
                              </div>
                            </div>

                            <Button className="gap-2 w-full sm:w-auto">
                              <Download className="w-4 h-4" />
                              Yuklab olish
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Favorites */}
              <TabsContent value="favorites" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sevimli mahsulotlar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-gray-500">Sevimlilar ro'yxati bo'sh</div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="mt-6">
                <div className="space-y-6">
                  {/* Personal Information */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <User className="w-5 h-5" />
                          Shaxsiy ma'lumotlar
                        </CardTitle>
                        <Button
                          variant={editMode ? "default" : "outline"}
                          size="sm"
                          onClick={() => setEditMode(!editMode)}
                        >
                          {editMode ? "Saqlash" : "Tahrirlash"}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                          <User className="w-4 h-4 text-gray-500" />
                          Ism
                        </Label>
                        <Input
                          id="name"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          disabled={!editMode}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          disabled={!editMode}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          Telefon raqami
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={userPhone}
                          onChange={(e) => setUserPhone(e.target.value)}
                          disabled={!editMode}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Change Password */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        Parolni o'zgartirish
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="currentPassword">Joriy parol</Label>
                        <Input id="currentPassword" type="password" placeholder="••••••••" />
                      </div>
                      <div>
                        <Label htmlFor="newPassword">Yangi parol</Label>
                        <Input id="newPassword" type="password" placeholder="••••••••" />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">Parolni tasdiqlang</Label>
                        <Input id="confirmPassword" type="password" placeholder="••••••••" />
                      </div>
                      <Button className="w-full">Parolni yangilash</Button>
                    </CardContent>
                  </Card>

                  {/* Notifications */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="w-5 h-5" />
                        Bildirishnomalar
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Email bildirishnomalar</h4>
                          <p className="text-sm text-gray-500">Yangi mahsulotlar va aksiyalar haqida xabar oling</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">SMS bildirishnomalar</h4>
                          <p className="text-sm text-gray-500">Xaridlar va to'lovlar haqida SMS oling</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Telegram bildirishnomalar</h4>
                          <p className="text-sm text-gray-500">Telegram orqali yangiliklarni oling</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            <div className="text-center mt-6">
              <Button variant="ghost" onClick={onBack}>
                Bosh sahifaga qaytish
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
