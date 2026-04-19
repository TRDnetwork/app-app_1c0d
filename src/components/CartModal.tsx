// PERF: Split from monolithic index.html
// PERF: Move Stripe loading to dynamic import
// PERF: Add error boundary pattern
// MOBILE: Added pull-to-refresh simulation, bottom sheet behavior, and safe area handling
import { useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const CheckoutButton = lazy(() => import('./CheckoutButton'));

type CartModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { state, dispatch } = useCart();
  const total = state.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const [refreshing, setRefreshing] = useState(false);

  const handleRemove = (id: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end justify-center p-0 md:p-4 pb-safe"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            className="bg-surface border-t border-[#2d2d3a] rounded-t-xl p-6 max-w-lg w-full max-h-96 overflow-y-auto touch-pan-y"
            onClick={e => e.stopPropagation()}
          >
            {/* Pull-to-refresh indicator */}
            <div 
              className="w-12 h-1 bg-gray-500 rounded-full mx-auto mb-4 cursor-ns-resize"
              onTouchStart={handleRefresh}
            />
            <h3 className="text-2xl font-bold mb-4 text-white text-center">Your Cart</h3>
            {state.cart.length === 0 ? (
              <p className="text-text_dim text-center">Your cart is empty</p>
            ) : (
              <>
                {state.cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center mb-2 pb-2 border-b border-[#2d2d3a]">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-text_dim">Qty: {item.qty}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-accent_alt">${(item.price * (item.qty || 1)).toFixed(2)}</span>
                      <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-400 text-sm min-w-8 min-h-8 flex items-center justify-center" aria-label={`Remove ${item.name}`}>✕</button>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between font-bold mt-4 pt-4 border-t border-[#2d2d3a]">
                  <span>Total:</span>
                  <span className="text-accent_alt">${total.toFixed(2)}</span>
                </div>
              </>
            )}
            <div className="flex space-x-4 mt-6">
              <button onClick={onClose} className="flex-1 py-3 border border-[#2d2d3a] rounded-lg hover:bg-[#2d2d3a] transition text-center">
                Continue Browsing
              </button>
              {state.cart.length > 0 && (
                <Suspense fallback={<button className="flex-1 py-3 bg-accent_alt text-white rounded-lg font-semibold text-center">Processing...</button>}>
                  <CheckoutButton total={total} onCheckoutComplete={handleClear} />
                </Suspense>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}