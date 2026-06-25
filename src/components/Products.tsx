import { useState } from 'react';
import { products, categories } from '../data/products';
import type { Product } from '../data/products';
import ProductCard from './ProductCard';

interface ProductsProps {
  onProductClick: (product: Product) => void;
}

export default function Products({ onProductClick }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredProducts =
    activeCategory === 'Semua'
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section id="produk" className="py-14 md:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-14">
          <p className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-[0.2em] mb-2 md:mb-3">
            Katalog Produk
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-gray-900 mb-3 md:mb-4">
            Produk Frozen Food
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-lg">
            Pilihan lengkap makanan beku berkualitas premium untuk keluarga Anda
          </p>
        </div>

        {/* Price Notice Banner */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl md:rounded-2xl p-3 md:p-5 mb-6 md:mb-10 flex items-start sm:items-center gap-2.5 md:gap-3">
          <span className="text-xl md:text-2xl flex-shrink-0 mt-0.5 sm:mt-0">📋</span>
          <p className="text-amber-800 font-medium text-xs md:text-base">
            <span className="font-bold">Catatan:</span> Harga yang tercantum hanya untuk melihat harga. 
            Jika ingin membeli, datanglah ke toko kami secara langsung.
          </p>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-2 md:pb-0 md:flex-wrap md:justify-center gap-2 mb-8 md:mb-12 -mx-4 px-4 md:mx-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 md:px-5 md:py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                activeCategory === cat
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-gray-500 text-lg">Tidak ada produk di kategori ini</p>
          </div>
        )}
      </div>
    </section>
  );
}
