import { Sparkles, ArrowDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Frozen Food Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 via-primary-800/65 to-primary-700/40 md:from-primary-900/75 md:via-primary-800/60 md:to-primary-700/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-24 pb-8 md:pt-20 md:pb-0 w-full">
        <div className="max-w-3xl text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 md:mb-8 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-primary-300" />
            <span className="text-xs md:text-sm font-medium text-white/90">
              Frozen Food Premium Berkualitas
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-4 md:mb-6 animate-fade-in-up leading-[1.1] text-left" style={{ animationDelay: '0.2s' }}>
            Karwati{' '}
            <span className="block">Frozen Mart</span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 md:mb-10 max-w-2xl leading-relaxed animate-fade-in-up text-left" style={{ animationDelay: '0.4s' }}>
            Temukan pilihan frozen food terlengkap dengan kualitas premium. 
            Segar, higienis, dan praktis untuk keluarga tercinta Anda.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up justify-start" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => onNavigate('produk')}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-white text-primary-800 font-semibold rounded-xl hover:bg-cream-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-sm sm:text-base"
            >
              Lihat Produk
            </button>
            <button
              onClick={() => onNavigate('kontak')}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base"
            >
              Hubungi Kami
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 md:mt-20 pb-6 md:pb-10 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="border-t border-white/20 pt-6 md:pt-8">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">500+</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider mt-1">Produk Tersedia</p>
              </div>
              <div className="border-l border-white/20 pl-4 sm:pl-8">
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">10K+</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider mt-1">Pelanggan Puas</p>
              </div>
              <div className="border-l border-white/20 pl-4 sm:pl-8">
                <div className="flex items-center gap-1">
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">5</p>
                  <span className="text-lg sm:text-2xl text-yellow-400">★</span>
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider mt-1">Rating Terbaik</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-5 h-5 md:w-6 md:h-6 text-white/50" />
      </div>
    </section>
  );
}
