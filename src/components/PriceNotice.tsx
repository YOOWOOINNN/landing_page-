import { Info, MapPin } from 'lucide-react';

export default function PriceNotice() {
  return (
    <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-3 md:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 md:w-5 md:h-5 text-primary-200 flex-shrink-0" />
            <p className="text-white font-medium text-xs sm:text-sm md:text-base">
              Hanya untuk melihat harga — jika ingin membeli, datanglah ke toko kami!
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 md:px-4 md:py-1.5">
            <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary-200" />
            <span className="text-white/90 text-xs md:text-sm font-medium">Kunjungi Toko</span>
          </div>
        </div>
      </div>
    </section>
  );
}
