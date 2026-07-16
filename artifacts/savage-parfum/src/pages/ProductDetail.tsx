import { useState, useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Heart, Ruler, Clock } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;
  const product = products.find(p => p.id === id);
  
  const [selectedSize, setSelectedSize] = useState<number>(0);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start', breakpoints: { '(min-width: 768px)': { active: false } } });

  useEffect(() => {
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-4xl mb-4">Producto no encontrado</h1>
        <p className="text-muted-foreground mb-8">El perfume que estás buscando no existe o fue removido.</p>
        <Link href="/perfumes" className="bg-foreground text-background px-8 py-4 uppercase tracking-widest text-sm hover:bg-accent transition-colors">
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.brand === product.brand || p.category === product.category).filter(p => p.id !== product.id).slice(0, 4);


  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container px-6">
        {/* Breadcrumbs */}
        <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-8 flex gap-2">
          <Link href="/" className="hover:text-foreground">Inicio</Link>
          <span>/</span>
          <Link href="/perfumes" className="hover:text-foreground">Perfumes</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 mb-32">
          {/* Gallery Area */}
          <div className="flex gap-4 h-[60vh] md:h-[80vh] sticky top-24">
            <div className="flex-1 relative overflow-hidden bg-secondary">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={product.id}
                className="w-full h-full"
              >
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${product.gradientClass}`} />
                )}
              </motion.div>
              {product.isNew && (
                <span className="absolute top-6 left-6 text-xs uppercase tracking-widest bg-foreground text-background px-4 py-2 font-medium">
                  Nuevo
                </span>
              )}
              {!product.inStock && (
                <span className="absolute top-6 right-6 text-xs uppercase tracking-widest bg-foreground/80 text-background px-4 py-2 font-medium">
                  Sin Stock
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col pt-8">
            <div className="mb-8">
              <p className="text-sm uppercase tracking-widest text-accent mb-3">{product.brand}</p>
              <h1 className="font-display text-4xl md:text-5xl mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground uppercase tracking-widest mb-6 border-b border-border pb-6">
                <span>{product.concentration}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{product.category}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>{product.olfactiveFamily}</span>
              </div>
              
              <div className="flex items-end gap-4 mb-8">
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-3xl font-medium">
                  {formatPrice(product.price)}
                </span>
              </div>

              <p className="text-lg font-light leading-relaxed text-muted-foreground mb-12">
                {product.description}
              </p>
            </div>

            {/* Sizes */}
            <div className="mb-12">
              <h3 className="text-xs uppercase tracking-widest font-medium mb-4 flex justify-between">
                Seleccionar Tamaño 
                <span className="text-muted-foreground font-normal lowercase">{selectedSize} ml</span>
              </h3>
              <div className="flex gap-4">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-4 border text-sm transition-colors ${
                      selectedSize === size 
                        ? 'border-foreground bg-foreground text-background' 
                        : 'border-border bg-transparent hover:border-foreground/50'
                    }`}
                  >
                    {size} ml
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-16">
              {product.inStock ? (
                <div className="flex gap-4">
                  <button
                    onClick={() => addToCart(product, selectedSize)}
                    className="flex-1 bg-foreground text-background py-5 uppercase tracking-widest text-sm hover:bg-accent transition-colors"
                    aria-label={`Agregar ${product.name} al carrito`}
                  >
                    Agregar al Carrito
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="w-16 flex items-center justify-center border border-border hover:border-accent hover:text-accent transition-colors"
                    aria-label={isWishlisted ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-accent text-accent' : ''}`} />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="w-full bg-secondary border border-border py-5 text-center uppercase tracking-widest text-sm text-muted-foreground cursor-not-allowed">
                    Sin Stock — Temporalmente Agotado
                  </div>
                  <a
                    href="https://www.instagram.com/savageparfum_/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 border border-foreground/40 py-4 uppercase tracking-widest text-sm text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                    aria-label="Consultar disponibilidad por Instagram"
                  >
                    Consultar disponibilidad por Instagram
                  </a>
                </div>
              )}
            </div>

            {/* Olfactive Pyramid */}
            <div className="border-t border-border pt-12">
              <h3 className="font-display text-2xl mb-8">Pirámide Olfativa</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Notas de Salida</h4>
                  <p className="text-foreground">{product.topNotes.join(' · ')}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Notas de Corazón</h4>
                  <p className="text-foreground">{product.heartNotes.join(' · ')}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Notas de Fondo</h4>
                  <p className="text-foreground">{product.baseNotes.join(' · ')}</p>
                </div>
              </div>
            </div>

            {/* Tech Specs */}
            <div className="grid grid-cols-2 gap-8 mt-12 bg-secondary p-8">
              <div className="flex flex-col gap-2">
                <Clock className="w-5 h-5 text-accent" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Duración</span>
                <span className="font-medium">{product.duration}</span>
              </div>
              <div className="flex flex-col gap-2">
                <Ruler className="w-5 h-5 text-accent" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Proyección</span>
                <span className="font-medium">{product.projection}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-16 border-t border-border">
            <h2 className="font-display text-3xl mb-12 text-center">También te puede interesar</h2>
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6 -ml-6 md:ml-0 px-6 md:px-0 md:grid md:grid-cols-4">
                {relatedProducts.map(p => (
                  <div key={p.id} className="flex-[0_0_80%] min-w-0 md:flex-auto">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
