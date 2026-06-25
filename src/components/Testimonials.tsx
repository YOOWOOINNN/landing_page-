import { useState } from 'react';
import { Star, Quote, Send, CheckCircle, User, MessageSquarePlus } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    name: 'Bapak Ahmad Riyadi',
    avatar: '😊',
    role: 'pelanggan',
    rating: 5,
    text: 'Sudah langganan di sini sejak lama. Stok selalu lengkap, pelayanan ramah, dan kualitas produknya konsisten. Sangat recommended untuk stok warung.',
  },
  {
    name: 'Ibu Dewi Kartika',
    avatar: '😊',
    role: 'pelanggan',
    rating: 5,
    text: 'Bakso dan siomay dari sini selalu jadi andalan catering saya. Pelanggan saya puas dengan kualitasnya. Harga grosir juga sangat bersahabat.',
  },
  {
    name: 'Rina Amelia',
    avatar: '😊',
    role: 'pelanggan',
    rating: 4,
    text: 'Sebagai anak kos, frozen food dari Karwati sangat membantu. Tinggal goreng atau kukus, sudah jadi makanan enak. Kentang goreng crinkle favorit saya!',
  },
  {
    name: 'Bapak Hendra',
    avatar: '😊',
    role: 'pelanggan',
    rating: 5,
    text: 'Tempat belanja frozen food terlengkap di daerah sini. Pelayanannya cepat dan produknya selalu fresh. Sangat direkomendasikan!',
  },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form fields
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formText.trim()) return;

    const newTestimonial: Testimonial = {
      name: formName.trim(),
      role: formRole.trim() || 'Pelanggan',
      avatar: '😊',
      rating: formRating,
      text: formText.trim(),
    };

    setTestimonials((prev) => [newTestimonial, ...prev]);
    setFormName('');
    setFormRole('');
    setFormRating(5);
    setFormText('');
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 3000);
  };

  return (
    <section className="py-14 md:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-14">
          <p className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-[0.2em] mb-2 md:mb-3">
            Testimoni Pelanggan
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-gray-900 mb-3 md:mb-4">
            Apa Kata Mereka?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-lg">
            Ribuan pelanggan puas telah mempercayai Karwati Frozen Mart
          </p>
        </div>

        {/* ===== WRITE TESTIMONIAL SECTION ===== */}
        <div className="mb-8 md:mb-14">
          {/* Toggle button */}
          {!showForm && !submitted && (
            <div className="flex justify-center">
              <button
                onClick={() => setShowForm(true)}
                className="group flex items-center gap-2.5 md:gap-3 px-5 py-3 md:px-8 md:py-4 bg-white border-2 border-dashed border-primary-300 rounded-xl md:rounded-2xl hover:border-primary-500 hover:bg-primary-50 transition-all duration-300 shadow-sm hover:shadow-md w-full sm:w-auto"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 flex-shrink-0">
                  <MessageSquarePlus className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 group-hover:text-primary-700 transition-colors text-sm md:text-base">
                    Tulis Testimoni Anda
                  </p>
                  <p className="text-[10px] md:text-xs text-gray-500">
                    Bagikan pengalaman belanja Anda
                  </p>
                </div>
              </button>
            </div>
          )}

          {/* Success message */}
          {submitted && (
            <div className="max-w-2xl mx-auto animate-fade-in-up">
              <div className="flex items-center gap-3 md:gap-4 p-4 md:p-6 bg-green-50 border border-green-200 rounded-xl md:rounded-2xl">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 md:w-7 md:h-7 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-green-800 text-base md:text-lg">Terima Kasih!</h4>
                  <p className="text-green-700 text-xs md:text-sm">
                    Testimoni Anda berhasil ditambahkan. 🎉
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          {showForm && !submitted && (
            <div className="max-w-2xl mx-auto animate-fade-in-up">
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                {/* Form Header */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-4 md:px-6 py-4 md:py-5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 md:gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white/20 flex items-center justify-center">
                      <MessageSquarePlus className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base md:text-lg">Tulis Testimoni</h3>
                      <p className="text-primary-200 text-[10px] md:text-xs">
                        Bagikan pengalaman Anda
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-white/60 hover:text-white text-xs md:text-sm font-medium transition-colors"
                  >
                    Batal
                  </button>
                </div>

                <div className="p-4 md:p-6 space-y-4 md:space-y-5">
                  {/* Name & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-1.5">
                        Nama Anda <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Contoh: Ibu Ani"
                          required
                          className="w-full pl-9 md:pl-10 pr-4 py-2.5 md:py-3 rounded-lg md:rounded-xl border border-gray-200 bg-cream-50 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder:text-gray-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1.5 md:mb-2">
                      Berikan Rating <span className="text-red-400">*</span>
                    </label>
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-0.5 transition-transform hover:scale-125"
                          >
                            <Star
                              className={`w-7 h-7 md:w-8 md:h-8 transition-colors ${star <= (hoverRating || formRating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-gray-200 text-gray-200'
                                }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-xs md:text-sm font-semibold text-gray-600 bg-cream-100 px-2.5 py-1 rounded-lg">
                        {formRating}/5
                      </span>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-1.5">
                      Ulasan Anda <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      value={formText}
                      onChange={(e) => setFormText(e.target.value)}
                      placeholder="Ceritakan pengalaman belanja Anda di Karwati Frozen Mart..."
                      rows={3}
                      required
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl border border-gray-200 bg-cream-50 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder:text-gray-400 resize-none transition-all"
                    />
                    <p className="text-[10px] md:text-xs text-gray-400 mt-1">
                      Minimum 10 karakter
                    </p>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={!formName.trim() || formText.trim().length < 10}
                    className="w-full flex items-center justify-center gap-2 py-3 md:py-3.5 bg-primary-600 text-white rounded-lg md:rounded-xl font-semibold text-sm hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-primary-600/20 disabled:shadow-none"
                  >
                    <Send className="w-4 h-4" />
                    Kirim Testimoni
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Testimonials Marquee - scrolling right to left */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-r from-cream-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-l from-cream-50 to-transparent z-10 pointer-events-none" />

          <div className="marquee-wrapper group/marquee">
            <div className="marquee-track">
              {/* First set */}
              {testimonials.map((testimonial, index) => (
                <div
                  key={`a-${testimonial.name}-${index}`}
                  className="marquee-card bg-white rounded-xl md:rounded-2xl p-5 md:p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-500 group relative flex-shrink-0 w-[300px] md:w-[380px]"
                >
                  {/* New badge */}
                  {index === 0 && testimonials.length > defaultTestimonials.length && (
                    <div className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg z-10">
                      BARU
                    </div>
                  )}

                  {/* Quote Icon */}
                  <div className="absolute top-5 right-5 md:top-6 md:right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="w-8 h-8 md:w-12 md:h-12 text-primary-600" />
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 md:gap-1 mb-3 md:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < testimonial.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'fill-gray-200 text-gray-200'
                          }`}
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 text-xs md:text-base">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2.5 md:gap-3 pt-3 md:pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-50 flex items-center justify-center text-xl md:text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-xs md:text-sm">{testimonial.name}</h4>
                      <p className="text-[10px] md:text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Duplicate set for seamless loop */}
              {testimonials.map((testimonial, index) => (
                <div
                  key={`b-${testimonial.name}-${index}`}
                  className="marquee-card bg-white rounded-xl md:rounded-2xl p-5 md:p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-500 group relative flex-shrink-0 w-[300px] md:w-[380px]"
                >
                  {/* Quote Icon */}
                  <div className="absolute top-5 right-5 md:top-6 md:right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="w-8 h-8 md:w-12 md:h-12 text-primary-600" />
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 md:gap-1 mb-3 md:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < testimonial.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'fill-gray-200 text-gray-200'
                          }`}
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 text-xs md:text-base">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2.5 md:gap-3 pt-3 md:pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-50 flex items-center justify-center text-xl md:text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-xs md:text-sm">{testimonial.name}</h4>
                      <p className="text-[10px] md:text-xs text-gray-500">{testimonial.role}</p>
                    </div>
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
