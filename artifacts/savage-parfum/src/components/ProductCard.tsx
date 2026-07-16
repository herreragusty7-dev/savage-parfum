import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Heart } from 'lucide-react';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useWishlist } from '@/context/WishlistContext';

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group relative flex flex-col bg-card"
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-secondary">
        <Link href={`/producto/${product.id}`}>
          <div className={`w-full h-full bg-gradient-to-br ${product.gradientClass} transition-transform duration-700 group-hover:scale-105`} />
        </Link>
        
        {product.isNew && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-foreground text-background px-3 py-1 font-medium">
            Nuevo
          </span>
        )}
        {product.isBestseller && !product.isNew && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-accent text-accent-foreground px-3 py-1 font-medium">
            Más Vendido
          </span>
        )}

        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-accent text-accent' : ''}`} />
        </button>

        <Link href={`/producto/${product.id}`} className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-md py-4 text-center text-sm uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium border-t border-border">
          Ver Producto
        </Link>
      </div>

      <div className="flex flex-col flex-1 px-2 pb-4">
        <span className="text-[10px] uppercase tracking-widest text-accent mb-1">{product.brand}</span>
        <Link href={`/producto/${product.id}`} className="font-display text-xl mb-1 hover:text-accent transition-colors line-clamp-1">
          {product.name}
        </Link>
        <span className="text-xs text-muted-foreground mb-3">{product.concentration} · {product.sizes[0]}ml</span>
        
        <div className="mt-auto flex items-center gap-2">
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-sm font-medium">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
