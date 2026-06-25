import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PriceNotice from './components/PriceNotice';
import Products from './components/Products';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ProductDetail from './components/ProductDetail';
import type { Product } from './data/products';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = useCallback((section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(section);
  }, []);

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedProduct(null);
    document.body.style.overflow = '';
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sections = ['home', 'produk', 'tentang', 'kontak'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />
      <Hero onNavigate={handleNavigate} />
      <PriceNotice />
      <Products onProductClick={handleProductClick} />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={handleCloseDetail}
          onProductClick={handleProductClick}
        />
      )}
    </div>
  );
}
