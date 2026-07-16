import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();

  const isHome = location === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const headerClasses = `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
    isScrolled || !isHome || isMobileMenuOpen
      ? 'bg-background text-foreground shadow-sm'
      : 'bg-transparent text-white'
  }`;

  const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Perfumes', href: '/perfumes' },
    { label: 'Colecciones', href: '/coleccion/novedades' },
  ];

  return (
    <>
      <header className={headerClasses}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex-1 lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <div className="hidden lg:flex flex-1 gap-8 text-sm uppercase tracking-widest font-medium">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-accent transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/" className="font-display text-2xl tracking-[0.1em] font-medium shrink-0 text-center">
            SAVAGE PARFUM
          </Link>

          <div className="flex-1 flex justify-end items-center gap-4 lg:gap-6">
            <button onClick={onOpenSearch} className="p-2 hover:text-accent transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/perfumes" className="p-2 hover:text-accent transition-colors relative hidden sm:block">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsCartOpen(true)} className="p-2 hover:text-accent transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background text-foreground"
          >
            <div className="p-6 h-20 flex items-center justify-between border-b">
              <span className="font-display text-xl tracking-widest">SAVAGE</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-8 flex flex-col gap-6 text-2xl font-display">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block hover:text-accent transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
