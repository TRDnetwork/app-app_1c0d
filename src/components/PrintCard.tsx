// PERF: Split from monolithic index.html
// PERF: Add loading="lazy" to image
// PERF: Add explicit width/height
// MOBILE: Enhanced touch targets, responsive layout, and swipe gesture prep
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import type { CartItem } from '../types';

type PrintCardProps = {
  item: CartItem;
};

export default function PrintCard({ item }: PrintCardProps) {
  const { dispatch } = useCart();
  
  return (
    <motion.div 
      className="card touch-manipulation"
      whileHover={{ y: -5 }}
      key={item.id}
      // MOBILE: Add swipe gesture handlers for future enhancement
      onTouchStart={(e) => {}} 
      onTouchMove={(e) => {}}
    >
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-48 object-cover rounded-lg mb-4" 
        loading="lazy"
        width="300"
        height="225"
      />
      <h3 className="text-xl font-bold mb-2">{item.name}</h3>
      <p className="text-text_dim text-sm mb-4">{item.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-accent_alt font-bold">${item.price}</span>
        <button 
          onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}
          className="btn-primary text-sm min-h-10 min-w-24 flex items-center justify-center"
          aria-label={`Add ${item.name} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}