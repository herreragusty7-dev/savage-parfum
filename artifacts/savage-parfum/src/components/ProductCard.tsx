import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Heart } from 'lucide-react';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useWishlist } from '@/context/WishlistContext';

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const hasImage = product.images && product.images.length > 0;
  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      whileHover={product.inStock ? { y: -4 } : {}}
      className={`group relative flex flex-col bg-card ${!product.inStock ? 'opacity-70' : ''}`}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-secondary">
        <Link href={`/producto/${product.id}`}>
          {hasImage ? (
            <img
              src={product.images![0]}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-700 ${product.inStock ? 'group-hover:scale-105' : 'grayscale-[30%]'}`}
              loading="lazy"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${product.gradientClass} transition-transform duration-700 ${product.inStock ? 'group-hover:scale-105' : ''}`} />
          )}
        </Link>

        {/* Badges top-left */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.inStock && product.isNew && (
            <span className="text-[10px] uppercase tracking-widest bg-foreground text-background px-3 py-1 font-medium">
              Nuevo
            </span>
          )}
          {product.inStock && discountPct && (
            <span className="text-[10px] uppercase tracking-widest bg-accent text-white px-3 py-1 font-medium">
              -{discountPct}% OFF
            </span>
          )}
          {!product.inStock && (
            <span className="text-[10px] uppercase tracking-widest bg-foreground/80 text-background px-3 py-1 font-medium">
              Sin Stock
            </span>
          )}
        </div>

        {/* In-stock indicator top-right for wishlist */}
        {product.inStock && (
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            data-testid={`button-wishlist-${product.id}`}
            className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-accent text-accent' : ''}`} />
          </button>
        )}

        {/* Out-of-stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/20 flex items-end justify-center pb-6 pointer-events-none">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 bg-foreground/70 px-4 py-2 backdrop-blur-sm">
              Agotado
            </span>
          </div>
        )}

        {product.inStock && (
          <Link
            href={`/producto/${product.id}`}
            data-testid={`link-ver-producto-${product.id}`}
            className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-md py-4 text-center text-sm uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium border-t border-border"
          >
            Ver Producto
          </Link>
        )}
      </div>

      <div className="flex flex-col flex-1 px-2 pb-4">
        <span className="text-[10px] uppercase tracking-widest text-accent mb-1">{product.brand}</span>
        <Link
          href={`/producto/${product.id}`}
          data-testid={`link-product-name-${product.id}`}
          className="font-display text-xl mb-1 hover:text-accent transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        <span className="text-xs text-muted-foreground mb-3">{product.concentration} · {product.sizes[0]}ml</span>

        <div className="mt-auto flex items-center gap-3">
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className={`text-sm font-medium ${product.originalPrice ? 'text-accent' : ''}`}>
            {formatPrice(product.price)}
          </span>
          {!product.inStock && (
            <span className="ml-auto text-[10px] uppercase tracking-widest text-muted-foreground">Vendido</span>
          )}
        </div>
      </div>

      {/* In-stock border highlight */}
      {product.inStock && (
        <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/30 transition-colors duration-500 pointer-events-none" />
      )}
    </motion.div>
  );
}
