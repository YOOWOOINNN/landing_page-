import { Star } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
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

  return (
    <div
      onClick={() => onClick(product)}
      className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-primary-200 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative h-36 sm:h-44 md:h-52 bg-cream-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.badge && (
          <div className={`absolute top-2 left-2 md:top-3 md:left-3 px-2 py-1 md:px-3 md:py-1.5 rounded-md md:rounded-lg text-[10px] md:text-xs font-bold flex items-center gap-0.5 md:gap-1 shadow-lg ${getBadgeColor(product.badge)}`}>
            <span className="text-xs md:text-sm">{getBadgeIcon(product.badge)}</span>
            {product.badge}
          </div>
        )}
        {product.discount && (
          <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-red-500 text-white px-1.5 py-0.5 md:px-2.5 md:py-1 rounded-md md:rounded-lg text-[10px] md:text-xs font-bold shadow-lg">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 md:p-5">
        <p className="text-[10px] md:text-xs font-semibold text-primary-500 uppercase tracking-wider mb-1 truncate">{product.category}</p>
        <h3 className="font-bold text-gray-800 text-sm md:text-lg mb-2 md:mb-3 group-hover:text-primary-700 transition-colors line-clamp-2 leading-snug">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
          <div className="flex items-center gap-0.5 md:gap-1">
            <Star className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-xs md:text-sm font-semibold text-gray-700">{product.rating}</span>
          </div>
          <span className="text-gray-300 text-xs">·</span>
          <span className="text-[10px] md:text-sm text-gray-500 truncate">{product.sold}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
          <span className="text-base md:text-xl font-bold text-gray-900">Rp {formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-[10px] md:text-sm text-gray-400 line-through">Rp {formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
