import { Phone, Send } from "lucide-react"

const CATEGORIES = ["Diplom ishlari", "Amaliy ishlar", "Mustaqil ishlar", "Taqdimotlar", "Referatlar"]

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Turkumlar</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <a href="#" className="hover:text-[#00C389] transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Statistika</h3>
            <div className="space-y-3">
              <div>
                <div className="text-3xl font-bold" style={{ color: "#00C389" }}>
                  5000+
                </div>
                <div className="text-sm">Tayyor mahsulotlar</div>
              </div>
              <div>
                <div className="text-3xl font-bold" style={{ color: "#00C389" }}>
                  150+
                </div>
                <div className="text-sm">Mutaxassislar</div>
              </div>
              <div>
                <div className="text-3xl font-bold" style={{ color: "#00C389" }}>
                  10,000+
                </div>
                <div className="text-sm">Mamnun mijozlar</div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Aloqa</h3>
            <div className="space-y-3">
              <a href="tel:+998901234567" className="flex items-center gap-2 hover:text-[#00C389] transition-colors">
                <Phone className="w-4 h-4" />
                <span>+998 90 123 45 67</span>
              </a>
              <a
                href="https://t.me/soff_moderator"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00C389] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>@soff_moderator (Savdo)</span>
              </a>
              <a
                href="https://t.me/hr_soffhub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00C389] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>@hr_soffhub (Texnik yordam)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2026 EduDocs. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
