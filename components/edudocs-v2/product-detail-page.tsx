"use client"

import { Header } from "./header"
import { Footer } from "./footer"
import { ChevronLeft, FileText, Download, Eye, Star, ShoppingCart, Heart, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useCart } from "./cart-context"
import { Card, CardContent } from "@/components/ui/card"
import { CheckoutModal } from "./checkout-modal"
import { useState } from "react"

interface ProductDetailPageProps {
  productId: string
  onBackToCategory: () => void
}

const productData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Latifa xalq og'zaki ijodining mavzu jihatidan turlari",
    price: 15000,
    fileType: "PPTX",
    fileSize: "43.7 KB",
    pages: 14,
    views: 342,
    downloads: 28,
    rating: 4.5,
    reviews: 12,
    image: "/uzbek-folklore-presentation.jpg",
    description:
      "O'zbek xalq og'zaki ijodi tarixining boy merosini o'rganish uchun tayyorlangan professional taqdimot. Latifalar, ularning turlari va xususiyatlari haqida batafsil ma'lumot berilgan.",
    seller: {
      name: "Jamshid Karimov",
      avatar: "/placeholder.svg?height=100&width=100",
      rating: 4.8,
      totalProducts: 156,
      memberSince: "2023",
    },
    features: ["Professional dizayn", "To'liq formatda", "Tahrirlanadigan fayl", "Yuqori sifatli grafikalar"],
    category: "Taqdimotlar",
  },
}

export function ProductDetailPage({ productId, onBackToCategory }: ProductDetailPageProps) {
  const product = productData[productId] || productData["1"]
  const { addItem } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      fileType: product.fileType,
    })
  }

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      fileType: product.fileType,
    })
    setShowCheckout(true)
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

      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={onBackToCategory}
            className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Ortga qaytish</span>
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Product Image and Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Image */}
              <Card>
                <CardContent className="p-6">
                  <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge
                      className={`absolute top-4 right-4 ${getFileTypeBadgeColor(product.fileType)} text-white font-bold`}
                    >
                      {product.fileType}
                    </Badge>
                  </div>

                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{product.rating}</span>
                      <span>({product.reviews} ta sharh)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      <span>{product.views} ta ko'rish</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="w-5 h-5" />
                      <span>{product.downloads} ta yuklab olish</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tabs - Description, Features, Reviews */}
              <Card>
                <CardContent className="p-6">
                  <Tabs defaultValue="description">
                    <TabsList className="w-full justify-start">
                      <TabsTrigger value="description">Ta'rif</TabsTrigger>
                      <TabsTrigger value="features">Xususiyatlar</TabsTrigger>
                      <TabsTrigger value="reviews">Sharhlar ({product.reviews})</TabsTrigger>
                    </TabsList>

                    <TabsContent value="description" className="mt-4">
                      <p className="text-gray-700 leading-relaxed">{product.description}</p>
                    </TabsContent>

                    <TabsContent value="features" className="mt-4">
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Fayl turi:</span>
                          <span className="font-semibold">{product.fileType}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Fayl hajmi:</span>
                          <span className="font-semibold">{product.fileSize}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Sahifalar soni:</span>
                          <span className="font-semibold">{product.pages} sahifa</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Turkum:</span>
                          <span className="font-semibold">{product.category}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h3 className="font-semibold mb-3">Qo'shimcha xususiyatlar:</h3>
                        <ul className="space-y-2">
                          {product.features.map((feature: string, index: number) => (
                            <li key={index} className="flex items-center gap-2 text-gray-700">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TabsContent>

                    <TabsContent value="reviews" className="mt-4">
                      <div className="space-y-4">
                        {[1, 2, 3].map((review) => (
                          <div key={review} className="border-b pb-4">
                            <div className="flex items-center gap-3 mb-2">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src="/placeholder.svg" />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-sm">Foydalanuvchi {review}</p>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">
                              Juda yaxshi material. Professional darajada tayyorlangan va foydali ma'lumotlar bilan
                              to'ldirilgan.
                            </p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Purchase Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-gray-900 mb-2">{product.price.toLocaleString()} so'm</div>
                    <p className="text-sm text-gray-600">Bir martalik to'lov</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <Button onClick={handleAddToCart} className="w-full gap-2" size="lg">
                      <ShoppingCart className="w-5 h-5" />
                      Savatga qo'shish
                    </Button>
                    <Button onClick={handleBuyNow} variant="outline" className="w-full gap-2 bg-transparent" size="lg">
                      <Download className="w-5 h-5" />
                      Hoziroq sotib olish
                    </Button>
                  </div>

                  <div className="flex gap-2 mb-6">
                    <Button variant="outline" size="icon" className="flex-1 bg-transparent">
                      <Heart className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="flex-1 bg-transparent">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* File Info */}
                  <div className="space-y-3 py-4 border-t border-b mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Fayl hajmi</p>
                        <p className="font-semibold">{product.fileSize}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Sahifalar</p>
                        <p className="font-semibold">{product.pages} ta</p>
                      </div>
                    </div>
                  </div>

                  {/* Seller Info */}
                  <div>
                    <h3 className="font-semibold mb-3">Sotuvchi</h3>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={product.seller.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{product.seller.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{product.seller.name}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{product.seller.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{product.seller.totalProducts} mahsulot</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <CheckoutModal isOpen={showCheckout} onClose={() => setShowCheckout(false)} />
    </>
  )
}
