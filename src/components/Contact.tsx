import { MapPin, Phone, Clock, MessageCircle, ShoppingBag } from 'lucide-react';

export default function Contact() {
  const MAP_QUERY = "-6.8163559, 107.1400863"; // Pabrik Abon Karwati Asli
  return (
    <section id="kontak" className="py-14 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-14">
          <p className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-[0.2em] mb-2 md:mb-3">
            Hubungi Kami
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-gray-900 mb-3 md:mb-4">
            Kontak & Lokasi
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-lg">
            Kunjungi toko kami atau hubungi melalui kontak di bawah ini
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-10">
          {/* Contact Info Cards */}
          <div className="space-y-3 md:space-y-5">
            {/* Address */}
            <div className="flex gap-3 md:gap-5 p-4 md:p-6 bg-cream-50 rounded-xl md:rounded-2xl border border-cream-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group">
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                <MapPin className="w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-0.5 md:mb-1 text-sm md:text-base">Alamat Toko</h4>
                <p className="text-gray-600 leading-relaxed text-xs md:text-base">
                  Karwati Frozen Mart — Rumah Frozen Terlengkap
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3 md:gap-5 p-4 md:p-6 bg-cream-50 rounded-xl md:rounded-2xl border border-cream-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group">
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                <Phone className="w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Telepon / WhatsApp</h4>
                <div className="space-y-2">
                  <a
                    href="https://web.whatsapp.com/send?phone=6282130973474&text=Halo%20Karwati%20Frozen%20Mart%2C%20saya%20ingin%20memesan%20produk."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-green-400 hover:bg-green-50 transition-all group/wa"
                  >
                    <span className="text-[10px] md:text-xs font-bold bg-primary-100 text-primary-700 px-2 py-0.5 rounded-md uppercase">Order</span>
                    <span className="text-gray-700 text-xs md:text-base font-medium">+62 821-3097-3474</span>
                    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 text-green-500 ml-auto flex-shrink-0 group-hover/wa:scale-110 transition-transform" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                  <a
                    href="https://web.whatsapp.com/send?phone=6287779495159&text=Halo%20Karwati%20Frozen%20Mart%2C%20saya%20ingin%20bertanya%20informasi."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-green-400 hover:bg-green-50 transition-all group/wa"
                  >
                    <span className="text-[10px] md:text-xs font-bold bg-cream-300 text-gray-700 px-2 py-0.5 rounded-md uppercase">Info</span>
                    <span className="text-gray-700 text-xs md:text-base font-medium">+62 877-7949-5159</span>
                    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 text-green-500 ml-auto flex-shrink-0 group-hover/wa:scale-110 transition-transform" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-3 md:gap-5 p-4 md:p-6 bg-cream-50 rounded-xl md:rounded-2xl border border-cream-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group">
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                <Clock className="w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-2 md:mb-3 text-sm md:text-base">Jam Operasional</h4>
                <div className="space-y-1">
                  {[
                    { day: 'Senin', time: '09:00 - 20:00' },
                    { day: 'Selasa', time: '09:00 - 20:00' },
                    { day: 'Rabu', time: '09:00 - 20:00' },
                    { day: 'Kamis', time: '09:00 - 20:00' },
                    { day: 'Jumat', time: '09:00 - 20:00' },
                    { day: 'Sabtu', time: '09:00 - 20:00' },
                    { day: 'Minggu', time: 'Tutup' },
                  ].map((item) => (
                    <div key={item.day} className="flex items-center justify-between text-xs md:text-sm">
                      <span className={`${item.time === 'Tutup' ? 'text-gray-400' : 'text-gray-600'}`}>{item.day}</span>
                      <span className={`font-semibold ${item.time === 'Tutup' ? 'text-red-400' : 'text-gray-800'}`}>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map & Social */}
          <div className="space-y-4 md:space-y-6">
            {/* Map Embed */}
            <div className="rounded-xl md:rounded-2xl overflow-hidden border border-cream-200 h-52 md:h-72 bg-cream-100 relative">
              <iframe
                className="pointer-events-none"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Lokasi Karwati Frozen Mart"
              />
              <a
                href="https://maps.app.goo.gl/CDodnGU1hUBrHqoUA"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 md:bottom-4 md:right-4 flex items-center gap-1.5 px-3 py-2 md:px-4 md:py-2.5 bg-white rounded-lg md:rounded-xl shadow-lg text-xs md:text-sm font-semibold text-primary-700 hover:bg-primary-50 transition-all z-10"
              >
                <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                Buka di Google Maps
              </a>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl md:rounded-2xl p-5 md:p-8 text-white">
              <h4 className="text-base md:text-xl font-display font-bold mb-1 md:mb-2">Ikuti Media Sosial Kami</h4>
              <p className="text-white/70 text-xs md:text-sm mb-4 md:mb-6">
                Follow untuk info promo, produk baru, dan tips memasak
              </p>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/karwatifrozenmart?igsh=dGNjZmplMjhidTI1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-3 p-2.5 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 fill-white">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-semibold">Instagram</p>
                    <p className="text-[10px] md:text-xs text-white/60 truncate">@karwatifrozenmart</p>
                  </div>
                </a>

                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@karwatifoodstore87?lang=id-ID&is_from_webapp=1&sender_device=mobile&sender_web_id=7644704628931790356"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-3 p-2.5 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 fill-white">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48 6.28 6.28 0 001.88-4.48V8.65a8.28 8.28 0 004.84 1.56V6.77a4.85 4.85 0 01-1.14-.08z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-semibold">TikTok</p>
                    <p className="text-[10px] md:text-xs text-white/60 truncate">@karwatifoodstore87</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://web.whatsapp.com/send?phone=6282130973474&text=Halo%20Karwati%20Frozen%20Mart%2C%20saya%20ingin%20bertanya%20tentang%20produk."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-3 p-2.5 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-semibold">WhatsApp</p>
                    <p className="text-[10px] md:text-xs text-white/60 truncate">+62 821-3097-3474</p>
                  </div>
                </a>

                {/* Shopee */}
                <a
                  href="https://shopee.co.id/karwatifoodstore87"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-3 p-2.5 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-semibold">Shopee</p>
                    <p className="text-[10px] md:text-xs text-white/60 truncate">karwatifoodstore87</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
