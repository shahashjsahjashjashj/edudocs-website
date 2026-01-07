import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <span className="font-bold text-xl">Ilmiy ish</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Professional darajada sifatli ta'lim materiallari platformasi
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold mb-4">Kategoriyalar</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="hover:text-white transition-colors cursor-pointer">Diplom ishlari</li>
              <li className="hover:text-white transition-colors cursor-pointer">Kurs ishlari</li>
              <li className="hover:text-white transition-colors cursor-pointer">Taqdimotlar</li>
              <li className="hover:text-white transition-colors cursor-pointer">Elektron kitoblar</li>
            </ul>
          </div>

          {/* Stats */}
          <div>
            <h3 className="font-bold mb-4">Statistika</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-2xl font-bold">5000+</span>
                <span className="text-white/80">Mahsulotlar</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-2xl font-bold">150+</span>
                <span className="text-white/80">Mutaxassislar</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-2xl font-bold">10,000+</span>
                <span className="text-white/80">Mijozlar</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Bog'lanish</h3>
            <Button className="gap-2 bg-white text-primary hover:bg-white/90 w-full">
              <Send className="w-4 h-4" />
              Telegram
            </Button>
            <p className="text-xs text-white/60 mt-4">Telegram: @ilmiyish_support</p>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
          <p>© 2026 Ilmiy Ishlar Markazi. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
