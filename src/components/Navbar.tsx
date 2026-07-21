import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Flavors', href: '#flavors' },
    { name: 'Where to Buy', href: '#locator' },
    { name: 'Rewards', href: '#rewards' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-cream shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo Mark */}
        <a href="#" className="flex items-center gap-2 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon rounded">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-xl transition-colors ${isScrolled ? 'bg-maroon text-cream' : 'bg-cream text-maroon'}`}>
            23
          </div>
          <span className={`font-display font-bold text-2xl tracking-tight transition-colors ${isScrolled ? 'text-maroon' : 'text-cream'}`}>
            The Legend
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon rounded px-1 ${
                isScrolled ? 'text-ink hover:text-maroon' : 'text-cream/90 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <AnimatePresence>
            {isScrolled && (
              <motion.a
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                href="#locator"
                className="bg-gold hover:bg-gold-hover text-maroon-dark font-bold py-2.5 px-6 rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Shop Now
              </motion.a>
            )}
          </AnimatePresence>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-maroon' : 'text-cream'} size={28} />
          ) : (
            <Menu className={isScrolled ? 'text-maroon' : 'text-cream'} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t border-cream-alt overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bold text-ink text-lg p-2 rounded hover:bg-cream-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#locator"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-gold text-maroon-dark text-center font-bold py-3 px-6 rounded-lg shadow-sm mt-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Shop Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
