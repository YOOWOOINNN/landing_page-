import { useEffect, useRef, useState } from 'react';
import { X, Star, Package, Heart, ChevronLeft } from 'lucide-react';
import type { Product } from '../data/products';
import { products } from '../data/products';
import ProductCard from './ProductCard';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

export default function ProductDetail({ product, onClose, onProductClick }: ProductDetailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [headerShrunk, setHeaderShrunk] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const getBadgeColor = (badge: string | null) => {
    switch (badge) {
      case 'TERLARIS':
        return 'bg-orange-500 text-white';
      case 'BARU':
        return 'bg-green-500 text-white';
      case 'PROMO':
        return 'bg-red-500 text-white';
      default:
        return '';
    }
  };

  const getBadgeIcon = (badge: string | null) => {
    switch (badge) {
      case 'TERLARIS':
        return '🔥';
      case 'BARU':
        return '✨';
      case 'PROMO':
        return '🏷️';
      default:
        return '';
    }
  };

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    setHeaderShrunk(false);
  }, [product]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      setHeaderShrunk(el.scrollTop > 40);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-stretch justify-center">
      <div className="flex flex-col w-full max-w-4xl my-0 mx-0 md:my-8 md:mx-4 md:rounded-3xl overflow-hidden animate-fade-in-up">

        {/* ===== STICKY HEADER ===== */}
        <div
          className={`flex-shrink-0 bg-cream-50 border-b border-cream-200 md:rounded-t-3xl transition-all duration-300 z-20 ${
            headerShrunk ? 'py-2.5 md:py-3 shadow-md' : 'py-3.5 md:py-5'
          }`}
        >
          <div className="flex items-center justify-between px-4 md:px-6">
            {/* Title – left */}
            <div className="min-w-0">
              <p
                className={`font-semibold text-primary-500 uppercase tracking-wider transition-all duration-300 text-left ${
                  headerShrunk ? 'text-[9px] md:text-[10px] mb-0' : 'text-[10px] md:text-xs mb-0.5 md:mb-1'
                }`}
              >
                Detail Produk
              </p>
              <h2
                className={`font-display font-bold text-gray-900 truncate transition-all duration-300 text-left ${
                  headerShrunk ? 'text-sm md:text-lg' : 'text-lg md:text-2xl'
                }`}
              >
                {product.name}
              </h2>
            </div>

            {/* Close button – right */}
            <button
              onClick={onClose}
              className="flex-shrink-0 ml-3 p-2 md:p-2.5 bg-white rounded-lg md:rounded-xl hover:bg-gray-100 transition-colors shadow-sm"
            >
              <X className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* ===== SCROLLABLE BODY ===== */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto bg-cream-50 md:rounded-b-3xl"
        >
          <div className="p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {/* Image */}
              <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-cream-100 aspect-square max-h-[320px] md:max-h-none">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <div
                    className={`absolute top-3 left-3 md:top-4 md:left-4 px-2.5 py-1 md:px-3 md:py-1.5 rounded-md md:rounded-lg text-xs md:text-sm font-bold flex items-center gap-1 md:gap-1.5 shadow-lg ${getBadgeColor(
                      product.badge
                    )}`}
                  >
                    <span>{getBadgeIcon(product.badge)}</span>
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-col">
                <p className="text-[10px] md:text-xs font-semibold text-primary-500 uppercase tracking-wider mb-1 md:mb-2">
                  {product.category}
                </p>
                <h3 className="text-xl md:text-3xl font-display font-bold text-gray-900 mb-3 md:mb-4">
                  {product.name}
                </h3>

                {/* Weight */}
                <div className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white rounded-full border border-cream-200 w-fit mb-3 md:mb-5">
                  <Package className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary-500" />
                  <span className="text-xs md:text-sm font-medium text-gray-700">{product.weight}</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 text-xs md:text-base">{product.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 md:w-5 md:h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-gray-200 text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-800 text-sm md:text-base">{product.rating}</span>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500 text-xs md:text-base">{product.sold}</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 md:gap-3 mb-5 md:mb-8 flex-wrap">
                  <span className="text-2xl md:text-3xl font-bold text-gray-900">
                    Rp {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm md:text-lg text-gray-400 line-through">
                        Rp {formatPrice(product.originalPrice)}
                      </span>
                      <span className="px-2 py-0.5 md:px-2.5 md:py-1 bg-red-50 text-red-600 text-xs md:text-sm font-bold rounded-md md:rounded-lg">
                        -{product.discount}%
                      </span>
                    </>
                  )}
                </div>

                {/* Notice */}
                <div className="bg-primary-50 border border-primary-200 rounded-lg md:rounded-xl p-3 md:p-4 mb-4 md:mb-6">
                  <p className="text-xs md:text-sm text-primary-700 font-medium">
                    ℹ️ Harga hanya untuk referensi. Silakan kunjungi toko kami untuk pembelian.
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 md:gap-3 mt-auto">
                  <button
                    onClick={onClose}
                    className="flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-3 md:py-3.5 bg-primary-600 text-white rounded-lg md:rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20"
                  >
                    <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                    Kembali
                  </button>
                  <button className="p-3 md:p-3.5 bg-white border-2 border-gray-200 rounded-lg md:rounded-xl hover:border-red-300 hover:bg-red-50 transition-all">
                    <Heart className="w-4 h-4 md:w-5 md:h-5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            </div>

            {/* Related Products */}
            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-cream-200">
              <p className="text-[10px] md:text-xs font-semibold text-primary-500 uppercase tracking-wider mb-1 md:mb-2">
                Produk Serupa
              </p>
              <h3 className="text-lg md:text-2xl font-display font-bold text-gray-900 mb-4 md:mb-6">
                Mungkin kamu suka ini
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onClick={onProductClick} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
