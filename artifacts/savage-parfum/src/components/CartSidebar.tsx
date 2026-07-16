import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { Link } from 'wouter';

export function CartSidebar() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart();

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    
    const text = items.map(item => 
      `${item.quantity}x ${item.product.name} (${item.size}ml) - ${formatPrice(item.product.price * item.quantity)}`
    ).join('%0A');
    
    const totalText = `%0A%0A*Total: ${formatPrice(cartTotal)}*`;
    const message = `Hola! Quiero realizar la siguiente compra:%0A%0A${text}${totalText}`;
    
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-display text-xl uppercase tracking-widest">Tu Carrito</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:text-accent transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                  <p className="font-display text-xl">Tu carrito está vacío</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-sm uppercase tracking-widest underline underline-offset-4 hover:text-accent"
                  >
                    Continuar Comprando
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                    <div className={`w-20 h-24 shrink-0 bg-gradient-to-br ${item.product.gradientClass} relative overflow-hidden`} />
                    <div className="flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="font-display text-lg leading-tight">{item.product.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs uppercase text-muted-foreground tracking-widest mt-1">{item.product.brand}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.size}ml | {item.product.concentration}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="p-1 px-2 hover:bg-secondary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="p-1 px-2 hover:bg-secondary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-border bg-secondary/30">
                <div className="flex justify-between items-center mb-6 text-lg">
                  <span className="font-display tracking-wide">Subtotal</span>
                  <span className="font-medium">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex flex-col gap-3">
                  <button className="w-full bg-foreground text-background py-4 uppercase tracking-widest text-sm hover:bg-accent hover:text-white transition-colors">
                    Finalizar Compra
                  </button>
                  <button 
                    onClick={handleWhatsAppCheckout}
                    className="w-full border border-foreground bg-transparent text-foreground py-4 uppercase tracking-widest text-sm hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors"
                  >
                    Comprar por WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
