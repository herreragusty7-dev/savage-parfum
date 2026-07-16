import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Filter, X } from 'lucide-react';

export default function Catalog() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(350000);
  const [sort, setSort] = useState('relevance');

  const brands = useMemo(() => Array.from(new Set(products.map(p => p.brand))).sort(), []);
  const genders = [
    { id: 'masculino', label: 'Masculino' },
    { id: 'femenino', label: 'Femenino' },
    { id: 'unisex', label: 'Unisex' },
    { id: 'arabe', label: 'Árabe' },
    { id: 'nicho', label: 'Nicho' }
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => selectedGenders.length === 0 || selectedGenders.includes(p.category))
      .filter(p => selectedBrands.length === 0 || selectedBrands.includes(p.brand))
      .filter(p => p.price <= priceRange)
      .sort((a, b) => {
        if (sort === 'price_asc') return a.price - b.price;
        if (sort === 'price_desc') return b.price - a.price;
        if (sort === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // relevance
      });
  }, [selectedGenders, selectedBrands, priceRange, sort]);

  const toggleFilter = (list: string[], setList: (l: string[]) => void, val: string) => {
    setList(list.includes(val) ? list.filter(item => item !== val) : [...list, val]);
  };

  const FilterContent = () => (
    <div className="flex flex-col gap-10">
      <div>
        <h3 className="text-xs uppercase tracking-widest font-medium mb-4">Categoría</h3>
        <div className="flex flex-col gap-3">
          {genders.map(g => (
            <label key={g.id} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedGenders.includes(g.id) ? 'bg-foreground border-foreground' : 'border-foreground/20 group-hover:border-foreground/50'}`}>
                {selectedGenders.includes(g.id) && <X className="w-3 h-3 text-background" />}
              </div>
              <span className="text-sm">{g.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest font-medium mb-4">Marca</h3>
        <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-4">
          {brands.map(b => (
            <label key={b} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedBrands.includes(b) ? 'bg-foreground border-foreground' : 'border-foreground/20 group-hover:border-foreground/50'}`}>
                {selectedBrands.includes(b) && <X className="w-3 h-3 text-background" />}
              </div>
              <span className="text-sm">{b}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest font-medium mb-4">Precio Máximo</h3>
        <input 
          type="range" 
          min="15000" 
          max="350000" 
          step="5000" 
          value={priceRange} 
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-foreground"
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>$15.000</span>
          <span>${priceRange.toLocaleString('es-AR')}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="font-display text-4xl mb-4">Catálogo Completo</h1>
            <p className="text-muted-foreground">Descubrí nuestra colección de fragancias exclusivas.</p>
          </div>
          
          <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-4">
            <button 
              onClick={() => setIsMobileFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 border border-border px-4 py-2 text-sm uppercase tracking-widest"
            >
              <Filter className="w-4 h-4" /> Filtros
            </button>
            
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent border border-border px-4 py-2 text-sm uppercase tracking-widest focus:outline-none focus:border-foreground appearance-none pr-8 cursor-pointer"
            >
              <option value="relevance">Relevancia</option>
              <option value="newest">Más Recientes</option>
              <option value="price_asc">Menor Precio</option>
              <option value="price_desc">Mayor Precio</option>
            </select>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Desktop Filters */}
          <aside className="hidden md:block w-64 shrink-0 sticky top-32 h-[calc(100vh-8rem)] overflow-y-auto pb-12">
            <FilterContent />
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="mb-6 text-sm text-muted-foreground">
              Mostrando {filteredProducts.length} producto{filteredProducts.length !== 1 && 's'}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-secondary border border-border">
                <h3 className="font-display text-2xl mb-4">No se encontraron resultados</h3>
                <p className="text-muted-foreground mb-8">Intentá ajustar los filtros para ver más productos.</p>
                <button 
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedGenders([]);
                    setPriceRange(350000);
                  }}
                  className="bg-foreground text-background px-8 py-3 uppercase tracking-widest text-sm hover:bg-accent transition-colors"
                >
                  Limpiar Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Sheet */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-background z-50 rounded-t-2xl flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="font-display text-xl uppercase tracking-widest">Filtros</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterContent />
              </div>
              <div className="p-6 border-t border-border flex gap-4">
                <button 
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedGenders([]);
                    setPriceRange(350000);
                  }}
                  className="flex-1 border border-foreground py-4 uppercase tracking-widest text-sm"
                >
                  Limpiar
                </button>
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="flex-1 bg-foreground text-background py-4 uppercase tracking-widest text-sm"
                >
                  Aplicar
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
