"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "./header"
import { Footer } from "./footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff } from "lucide-react"

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-1.84 8.673c-.139.623-.5.777-1.016.484l-2.8-2.063-1.351 1.3c-.15.15-.274.274-.562.274l.199-2.84 5.159-4.664c.224-.199-.049-.31-.347-.112l-6.374 4.012-2.747-.858c-.597-.187-.609-.597.125-.882l10.739-4.136c.498-.187.933.112.773.882z" />
    </svg>
  )
}

interface AuthPageProps {
  onAuthSuccess: (user: { name: string; email: string }) => void
  onBack: () => void
}

export function AuthPage({ onAuthSuccess, onBack }: AuthPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [registerName, setRegisterName] = useState("")
  const [registerEmail, setRegisterEmail] = useState("")
  const [registerPassword, setRegisterPassword] = useState("")
  const [registerPhone, setRegisterPhone] = useState("")

  const handleTelegramLogin = () => {
    // Simulate Telegram login - in production this would use Telegram Login Widget
    const telegramUser = {
      name: "Telegram User",
      email: "telegram@user.com",
    }
    onAuthSuccess(telegramUser)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate login
    onAuthSuccess({ name: "Foydalanuvchi", email: loginEmail })
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate registration
    onAuthSuccess({ name: registerName, email: registerEmail })
  }

  return (
    <>
      <Header />

      <main className="flex-1 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <Tabs defaultValue="login" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Kirish</TabsTrigger>
                <TabsTrigger value="register">Ro'yxatdan o'tish</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login">
                <Card>
                  <CardHeader>
                    <CardTitle>Hisobingizga kiring</CardTitle>
                    <CardDescription>Email va parolingizni kiriting</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-[#0088cc] hover:bg-[#0077b3] text-white border-0"
                        size="lg"
                        onClick={handleTelegramLogin}
                      >
                        <TelegramIcon className="w-5 h-5 mr-2" />
                        Telegram orqali kirish
                      </Button>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-white px-2 text-muted-foreground">Yoki</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="example@email.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="login-password">Parol</Label>
                        <div className="relative">
                          <Input
                            id="login-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <a href="#" className="text-sm text-primary hover:underline">
                          Parolni unutdingizmi?
                        </a>
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        Kirish
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register">
                <Card>
                  <CardHeader>
                    <CardTitle>Yangi hisob yaratish</CardTitle>
                    <CardDescription>Ma'lumotlaringizni to'ldiring</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-[#0088cc] hover:bg-[#0077b3] text-white border-0"
                        size="lg"
                        onClick={handleTelegramLogin}
                      >
                        <TelegramIcon className="w-5 h-5 mr-2" />
                        Telegram orqali ro'yxatdan o'tish
                      </Button>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-white px-2 text-muted-foreground">Yoki</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-name">Ism va familiya</Label>
                        <Input
                          id="register-name"
                          type="text"
                          placeholder="Ism Familiya"
                          value={registerName}
                          onChange={(e) => setRegisterName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-email">Email</Label>
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="example@email.com"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-phone">Telefon raqam</Label>
                        <Input
                          id="register-phone"
                          type="tel"
                          placeholder="+998 90 123 45 67"
                          value={registerPhone}
                          onChange={(e) => setRegisterPhone(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-password">Parol</Label>
                        <div className="relative">
                          <Input
                            id="register-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={registerPassword}
                            onChange={(e) => setRegisterPassword(e.target.value)}
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        Ro'yxatdan o'tish
                      </Button>
                    </form>
                  </CardContent>
                </Card>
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
