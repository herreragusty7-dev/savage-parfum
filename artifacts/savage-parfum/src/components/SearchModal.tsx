import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon } from 'lucide-react';
import { useLocation } from 'wouter';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [, setLocation] = useLocation();

  const results = query.length > 1
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.olfactiveFamily.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const navigate = (id: string) => {
    setLocation(`/producto/${id}`);
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Buscar fragancias"
        >
          <div className="container mx-auto px-6 py-8 relative flex-1 flex flex-col max-w-4xl">
            <button
              onClick={handleClose}
              className="absolute top-8 right-6 p-2 hover:text-accent transition-colors"
              aria-label="Cerrar búsqueda"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="mt-20 relative">
              <label htmlFor="search-input" className="sr-only">Buscar fragancias</label>
              <input
                id="search-input"
                autoFocus
                type="search"
                placeholder="Buscar fragancias, marcas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') handleClose();
                }}
                className="w-full bg-transparent border-b-2 border-foreground/20 py-4 pr-12 text-3xl font-display placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              />
              <SearchIcon className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground" aria-hidden="true" />
            </div>

            <div className="mt-12 overflow-y-auto flex-1">
              {query.length > 1 && results.length === 0 && (
                <p className="text-muted-foreground font-display text-xl text-center mt-12">
                  No encontramos resultados para "{query}"
                </p>
              )}

              {results.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4" role="listbox">
                  {results.map((product) => (
                    <li key={product.id} role="option" aria-selected="false">
                      <button
                        onClick={() => navigate(product.id)}
                        className="w-full flex gap-4 p-4 hover:bg-secondary cursor-pointer transition-colors group text-left"
                      >
                        <div className="w-20 h-24 shrink-0 overflow-hidden bg-secondary">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${product.gradientClass}`} />
                          )}
                        </div>
                        <div className="flex flex-col justify-center gap-1">
                          <p className="text-xs uppercase tracking-widest text-accent">{product.brand}</p>
                          <h4 className="font-display text-xl group-hover:text-accent transition-colors leading-tight">
                            {product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">{product.olfactiveFamily}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm font-medium">{formatPrice(product.price)}</span>
                            {!product.inStock && (
                              <span className="text-[10px] uppercase tracking-widest text-muted-foreground bg-secondary px-2 py-0.5">
                                Sin stock
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
