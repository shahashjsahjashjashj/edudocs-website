"use client"

import { useState } from "react"
import { HomePage } from "@/components/edudocs-v2/home-page"
import { CategoryListingPage } from "@/components/edudocs-v2/category-listing-page"
import { ProductDetailPage } from "@/components/edudocs-v2/product-detail-page"
import { CheckoutModal } from "@/components/edudocs-v2/checkout-modal"
import { AuthPage } from "@/components/edudocs-v2/auth-page"
import { ProfilePage } from "@/components/edudocs-v2/profile-page"
import { CartProvider } from "@/components/edudocs-v2/cart-context"

export default function EduDocsPage() {
  const [currentPage, setCurrentPage] = useState<"home" | "category" | "product" | "auth" | "profile">("home")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [selectedProductId, setSelectedProductId] = useState<string>("")
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage("category")
  }

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        {currentPage === "home" && (
          <HomePage
            onCategorySelect={handleCategorySelect}
            onCheckout={() => setIsCheckoutOpen(true)}
            onAuthClick={() => setCurrentPage(user ? "profile" : "auth")}
            user={user}
          />
        )}

        {currentPage === "category" && (
          <CategoryListingPage
            category={selectedCategory}
            onProductSelect={(productId) => {
              setSelectedProductId(productId)
              setCurrentPage("product")
            }}
            onBackToHome={() => setCurrentPage("home")}
            onCategorySelect={handleCategorySelect}
          />
        )}

        {currentPage === "product" && (
          <ProductDetailPage productId={selectedProductId} onBackToCategory={() => setCurrentPage("category")} />
        )}

        {currentPage === "auth" && (
          <AuthPage
            onAuthSuccess={(newUser) => {
              setUser(newUser)
              setCurrentPage("profile")
            }}
            onBack={() => setCurrentPage("home")}
          />
        )}

        {currentPage === "profile" && user && (
          <ProfilePage
            user={user}
            onLogout={() => {
              setUser(null)
              setCurrentPage("home")
            }}
            onBack={() => setCurrentPage("home")}
          />
        )}

        <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      </div>
    </CartProvider>
  )
}
