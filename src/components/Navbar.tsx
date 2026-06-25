import { useState, useEffect } from 'react';
import { Menu, X, Snowflake, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', section: 'home' },
    { label: 'Produk', section: 'produk' },
    { label: 'Tentang Kami', section: 'tentang' },
    { label: 'Kontak Kami', section: 'kontak' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-primary-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className={`w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center ${scrolled ? 'bg-primary-600' : 'bg-white/20 backdrop-blur-sm'}`}>
              <Snowflake className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-lg md:text-xl font-bold leading-tight ${scrolled ? 'text-primary-800' : 'text-white'}`}>
                Karwati
              </h1>
              <p className={`text-[10px] md:text-xs font-semibold tracking-[0.15em] md:tracking-[0.2em] uppercase ${scrolled ? 'text-primary-500' : 'text-primary-200'}`}>
                Frozen Mart
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => onNavigate(link.section)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeSection === link.section
                    ? scrolled
                      ? 'text-primary-700 bg-primary-50 font-semibold'
                      : 'text-white bg-white/20 font-semibold'
                    : scrolled
                    ? 'text-gray-600 hover:text-primary-600 hover:bg-primary-50/50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => onNavigate('kontak')}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-primary-600/25 hover:shadow-primary-600/40 hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              Pesan Sekarang
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-primary-800' : 'text-white'}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-primary-100 px-4 py-3 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.section}
              onClick={() => {
                onNavigate(link.section);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === link.section
                  ? 'text-primary-700 bg-primary-50 font-semibold'
                  : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              onNavigate('kontak');
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold mt-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Pesan Sekarang
          </button>
        </div>
      </div>
    </nav>
  );
}
