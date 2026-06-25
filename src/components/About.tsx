import { ShieldCheck,Award } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 md:w-7 md:h-7" />,
      title: 'Kualitas Terjamin',
      description: 'Semua produk melewati proses quality control ketat dan tersertifikasi BPOM & Halal.',
    },
    {
      icon: <Award className="w-6 h-6 md:w-7 md:h-7" />,
      title: 'Harga Terjangkau',
      description: 'Harga bersaing dengan kualitas premium. Banyak promo menarik setiap minggu.',
    },
  ];

  return (
    <section id="tentang" className="py-14 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image Side */}
          <div>
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/store.jpg"
                alt="Karwati Frozen Mart Store"
                className="w-full h-[280px] sm:h-[380px] md:h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Content Side */}
          <div>
            <p className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-[0.2em] mb-2 md:mb-3">
              Tentang Kami
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              Kenapa Pilih{' '}
              <span className="text-primary-600">Karwati</span>{' '}
              Frozen Mart?
            </h2>
            <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-8 md:mb-10">
              Karwati Frozen Mart hadir sebagai solusi kebutuhan frozen food premium untuk keluarga Indonesia.
              Kami berkomitmen menyediakan produk makanan beku berkualitas tinggi dengan harga yang terjangkau.
              Setiap produk kami dipilih dengan teliti dan disimpan dalam suhu optimal untuk menjaga
              kesegaran dan cita rasa.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-3 md:gap-4 p-4 md:p-5 rounded-xl md:rounded-2xl bg-cream-50 border border-cream-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5 md:mb-1 text-sm md:text-base">{feature.title}</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
