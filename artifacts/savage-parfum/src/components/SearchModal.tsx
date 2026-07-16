import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { products } from '@/data/products';

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [, setLocation] = useLocation();

  const results = query.length > 2 
    ? products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.brand.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex flex-col"
        >
          <div className="container mx-auto px-6 py-8 relative flex-1 flex flex-col max-w-4xl">
            <button 
              onClick={handleClose}
              className="absolute top-8 right-6 p-2 hover:text-accent transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="mt-20 relative">
              <input
                autoFocus
                type="text"
                placeholder="Buscar fragancias, marcas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-foreground/20 py-4 pr-12 text-3xl font-display placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              />
              <SearchIcon className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground" />
            </div>

            <div className="mt-12 overflow-y-auto flex-1">
              {query.length > 2 && results.length === 0 && (
                <p className="text-muted-foreground font-display text-xl text-center mt-12">
                  No encontramos resultados para "{query}"
                </p>
              )}

              {results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {results.map(product => (
                    <div 
                      key={product.id}
                      onClick={() => {
                        setLocation(`/producto/${product.id}`);
                        handleClose();
                      }}
                      className="flex gap-4 p-4 hover:bg-secondary cursor-pointer transition-colors group"
                    >
                      <div className={`w-20 h-24 shrink-0 bg-gradient-to-br ${product.gradientClass}`} />
                      <div className="flex flex-col justify-center">
                        <p className="text-xs uppercase tracking-widest text-accent mb-1">{product.brand}</p>
                        <h4 className="font-display text-xl group-hover:text-accent transition-colors">{product.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
