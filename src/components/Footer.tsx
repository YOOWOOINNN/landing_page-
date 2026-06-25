import { Snowflake, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 md:gap-3 mb-4 md:mb-5">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-primary-600 flex items-center justify-center">
                <Snowflake className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold leading-tight">Karwati</h3>
                <p className="text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase text-primary-300">Frozen Mart</p>
              </div>
            </div>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed">
              Rumah Frozen Terlengkap — Toko frozen food premium dengan kualitas terbaik untuk keluarga Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-5 text-primary-300">Menu</h4>
            <ul className="space-y-2 md:space-y-3">
              {['Home', 'Produk', 'Tentang Kami', 'Kontak'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-white text-xs md:text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-5 text-primary-300">Media Sosial</h4>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a href="https://www.instagram.com/karwatifrozenmart?igsh=dGNjZmplMjhidTI1" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-xs md:text-sm transition-colors flex items-center gap-2">
                  📸 Instagram
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@karwatifoodstore87?lang=id-ID" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-xs md:text-sm transition-colors flex items-center gap-2">
                  🎵 TikTok
                </a>
              </li>
              <li>
                <a href="https://shopee.co.id/karwatifoodstore87" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-xs md:text-sm transition-colors flex items-center gap-2">
                  🛒 Shopee
                </a>
              </li>
              <li>
                <a href="https://web.whatsapp.com/send?phone=6282130973474" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-xs md:text-sm transition-colors flex items-center gap-2">
                  💬 WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-5 text-primary-300">Kontak</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-white/60">
              <li>📞 Order: +62 821-3097-3474</li>
              <li>📞 Info: +62 877-7949-5159</li>
              <li>🕐 Sen - Sab: 09:00 - 20:00</li>
              <li>🚫 Minggu: Tutup</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <p className="text-white/40 text-xs md:text-sm text-center">
            © 2025 Karwati Frozen Mart. All rights reserved.
          </p>
          <p className="text-white/40 text-xs md:text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-400 fill-red-400" /> in Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
