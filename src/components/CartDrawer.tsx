import { CheckCircle2, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  orderPlaced: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: number, delta: number) => void;
  onCheckout: () => void;
}

const SERVICE_FEE = 40;

export function CartDrawer({
  isOpen,
  cart,
  orderPlaced,
  onClose,
  onUpdateQuantity,
  onCheckout,
}: CartDrawerProps) {
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/10 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 40, stiffness: 400 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col border-l border-stone-100"
          >
            <div className="p-10 border-b border-pastel-sage/20 bg-pastel-sage/5 flex items-center justify-between">
              <h2 className="text-serif text-2xl italic text-primary">Selection</h2>
              <button
                onClick={onClose}
                className="p-2 transition-all text-stone-300 hover:text-primary underline underline-offset-4 text-xs font-bold uppercase tracking-widest"
              >
                Close
              </button>
            </div>

            {orderPlaced ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center text-primary mb-8 border border-stone-100 shadow-soft">
                    <CheckCircle2 className="w-10 h-10 stroke-1" />
                  </div>
                </motion.div>
                <h3 className="text-serif text-2xl mb-4 text-primary italic">Confirmed</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed max-w-[200px] mx-auto">
                  Your selection has been curated and is on its way.
                </p>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mb-6 border border-stone-100">
                  <ShoppingCart className="w-6 h-6 text-stone-200 stroke-1" />
                </div>
                <p className="text-serif text-xl italic text-stone-300 mb-2">Empty</p>
                <p className="text-stone-300 text-[10px] font-bold uppercase tracking-widest px-10">
                  Add items from the menu to begin.
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-10 space-y-10">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-6 items-center">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-stone-50 shadow-soft">
                        <img
                          src={item.product.image}
                          className="w-full h-full object-cover"
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-primary text-sm mb-1 tracking-tight">{item.product.name}</h4>
                        <p className="font-light text-stone-400 italic text-sm mb-3">₹{item.product.price}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-stone-100 rounded-full bg-stone-50 overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1 px-3 hover:bg-stone-100 transition-colors text-stone-400"
                            >
                              {item.quantity === 1 ? <Trash2 className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                            </button>
                            <span className="w-6 text-center text-[10px] font-bold text-primary">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1 px-3 hover:bg-stone-100 transition-colors text-stone-400"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="font-medium text-primary text-sm italic">
                        ₹{item.product.price * item.quantity}
                      </div>
                    </div>
                  ))}

                  <div className="pt-10 border-t border-stone-50 space-y-4">
                    <div className="flex justify-between text-[10px] font-bold text-stone-300 uppercase tracking-widest">
                      <span>Subtotal</span>
                      <span className="text-primary">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-300 uppercase tracking-widest">
                      <span>Service</span>
                      <span className="text-primary">₹{SERVICE_FEE}</span>
                    </div>
                    <div className="flex justify-between font-medium text-2xl pt-8 border-t border-neutral-200 text-primary text-serif italic tracking-tight">
                      <span>Total</span>
                      <span>₹{cartTotal + SERVICE_FEE}</span>
                    </div>
                  </div>
                </div>

                <div className="p-10 bg-pastel-sage/5 border-t border-pastel-sage/10">
                  <button
                    onClick={onCheckout}
                    className="w-full bg-primary text-white py-5 rounded-full flex items-center justify-center gap-3 font-medium transition-all hover:opacity-90 text-sm tracking-wide shadow-lg shadow-primary/10 border border-primary/5"
                  >
                    Complete Checkout
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
