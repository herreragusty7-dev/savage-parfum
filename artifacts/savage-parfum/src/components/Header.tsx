import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

const LOGO_URL =
  'https://res.cloudinary.com/z0klcira/image/upload/v1784245531/1784245431607_kobcyt.png';

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();

  const isHome = location === '/';
  const isDark = (!isScrolled && isHome) || isMobileMenuOpen === false && !isScrolled && isHome;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const transparent = !isScrolled && isHome && !isMobileMenuOpen;

  const headerClasses = `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
    transparent ? 'bg-transparent text-white' : 'bg-background text-foreground shadow-sm'
  }`;

  const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Perfumes', href: '/perfumes' },
    { label: 'Colecciones', href: '/perfumes' },
  ];

  return (
    <>
      <header className={headerClasses}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Mobile hamburger */}
          <div className="flex-1 lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 -ml-2"
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Desktop nav */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex flex-1 gap-8 text-sm uppercase tracking-widest font-medium"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Center logo */}
          <Link href="/" className="shrink-0 flex items-center justify-center" aria-label="Savage Parfum — Inicio">
            <img
              src={LOGO_URL}
              alt="Savage Parfum"
              className={`h-10 w-auto object-contain transition-all duration-500 ${
                transparent ? '' : 'filter invert'
              }`}
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          {/* Right icons */}
          <div className="flex-1 flex justify-end items-center gap-4 lg:gap-6">
            <button
              onClick={onOpenSearch}
              className="p-2 hover:text-accent transition-colors"
              aria-label="Buscar fragancias"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/perfumes"
              className="p-2 hover:text-accent transition-colors relative hidden sm:block"
              aria-label={`Lista de deseos${wishlistCount > 0 ? ` — ${wishlistCount} productos` : ''}`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] flex items-center justify-center rounded-full" aria-hidden="true">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:text-accent transition-colors relative"
              aria-label={`Carrito de compras${cartCount > 0 ? ` — ${cartCount} productos` : ''}`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] flex items-center justify-center rounded-full" aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background text-foreground flex flex-col"
          >
            <div className="p-6 h-20 flex items-center justify-between border-b border-border">
              <img
                src={LOGO_URL}
                alt="Savage Parfum"
                className="h-8 w-auto object-contain filter invert"
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2"
                aria-label="Cerrar menú"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav aria-label="Menú móvil" className="p-8 flex flex-col gap-8 text-2xl font-display flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block hover:text-accent transition-colors"
                >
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
