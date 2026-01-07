export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">EduDocs</h3>
            <p className="text-sm leading-relaxed">
              Kurs ishlari, diplom hamda dissertatsiyalarni professional darajada, sifatli tarzda platformamiz orqali
              toping.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Turkumlar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Taqdimotlar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Kurs ishlari
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Diplom ishlari
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Biznes rejalar
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Ma'lumot</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Foydalanish shartlari
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Maxfiylik siyosati
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Yordam
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Aloqa</h3>
            <ul className="space-y-2 text-sm">
              <li>Telegram: @edudocs_uz</li>
              <li>Tel: +998 90 123 45 67</li>
              <li>Email: info@edudocs.uz</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2025 EduDocs. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-4 text-sm">
              <span>10,000+ mahsulot</span>
              <span>•</span>
              <span>5,000+ mijoz</span>
              <span>•</span>
              <span>200+ mutaxassis</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
