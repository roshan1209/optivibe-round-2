import { motion } from 'motion/react';
import { Product } from '../types';
import { RatingLeaves } from './RatingLeaves';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group bg-white dark:bg-neutral-900 p-5 rounded-[30px] card-shadow border border-emerald-50 dark:border-neutral-800 flex flex-col h-full  transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden bg-emerald-50 dark:bg-neutral-800 rounded-2xl mb-4 group-hover:scale-[1.02] transition-transform">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider shadow-sm">
          {product.category}
        </div>
      </div>

      <div className="flex flex-col flex-grow">
        <h5 className="font-bold text-sm text-emerald-950 dark:text-white mb-1 line-clamp-1">
          {product.name}
        </h5>
        
        <div className="flex items-center gap-1 mb-2">
          <RatingLeaves rating={product.rating} className="scale-75 origin-left" />
          <span className="text-[10px] text-gray-400 dark:text-neutral-500">
            ({product.ratingCount})
          </span>
        </div>
        
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-auto mb-4">
          ₹{product.price}
        </p>

        <div className="flex gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onViewDetails(product); }}
            className="flex-1 py-2 px-3 bg-emerald-50 dark:bg-neutral-800 hover:bg-emerald-100 dark:hover:bg-neutral-700 text-emerald-900 dark:text-white rounded-xl font-semibold transition-colors text-xs text-center"
          >
            Details
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="flex-1 py-2 px-3 emerald-gradient text-white rounded-xl font-semibold hover:brightness-110 transition-colors text-xs text-center shadow-md shadow-emerald-200/50 dark:shadow-none"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
