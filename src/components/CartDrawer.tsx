import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart, cartTotal, cartCount, setCheckoutOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#111111]/60 blur-xs backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Cart Panel Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-[#FAF9F6] text-[#111111] shadow-2xl z-50 flex flex-col border-l border-black/10"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-black/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[#C5A880]" />
                <h3 className="font-syne text-lg font-bold uppercase tracking-wider">Your Bag ({cartCount})</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer text-black"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center text-gray-400">
                    <ShoppingBag size={24} />
                  </div>
                  <p className="font-playfair text-lg italic text-gray-500">Your shopping bag is empty.</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-3 bg-[#111111] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C5A880] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="flex gap-4 pb-6 border-b border-black/5"
                  >
                    {/* Image */}
                    <div className="w-20 aspect-[3/4] bg-neutral-200 overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-playfair font-medium text-base text-[#111111] hover:text-[#C5A880] transition-colors leading-tight">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                          Size: {item.size}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-black/10 rounded-sm">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-black/5 text-[#111111] cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-black/5 text-[#111111] cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="font-mono text-sm font-semibold text-[#111111]">
                          ${item.product.price * item.quantity}.00
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Checkout Block */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-black/10 bg-[#FAF9F6]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs text-gray-500 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="font-mono">${cartTotal}.00</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 uppercase tracking-widest">
                    <span>Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="h-[1px] bg-black/5 my-2"></div>
                  <div className="flex justify-between items-end">
                    <span className="font-syne text-sm font-bold uppercase tracking-wider">Total</span>
                    <span className="font-mono text-xl font-bold text-[#111111]">${cartTotal}.00</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setCheckoutOpen(true);
                    setCartOpen(false);
                  }}
                  className="w-full py-4 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A880] transition-colors shadow-lg shadow-black/5 cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
