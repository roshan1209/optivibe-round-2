import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Product } from '../types';
import { RatingLeaves } from './RatingLeaves';
import { useState } from 'react';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

type TabType = 'overview' | 'materials' | 'impact';

export function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-50"
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              <div className="flex justify-end absolute right-4 top-4 z-10">
                <button
                  onClick={onClose}
                  className="p-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md rounded-full text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col md:flex-row overflow-y-auto">
                {/* Left: Image */}
                <div className="w-full md:w-1/2 h-64 md:h-auto bg-neutral-100 dark:bg-neutral-800 shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right: Content */}
                <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col">
                  <div className="mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {product.category}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                    {product.name}
                  </h2>
                  
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                      ₹{product.price}
                    </span>
                    <div className="flex items-center gap-2">
                      <RatingLeaves rating={product.rating} />
                      <span className="text-sm text-neutral-500 dark:text-neutral-400">
                        ({product.ratingCount} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Tabs Navigation */}
                  <div className="flex border-b border-neutral-200 dark:border-neutral-800 mb-6">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`pb-3 px-4 font-medium text-sm transition-colors relative ${
                        activeTab === 'overview' 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'
                      }`}
                    >
                      Overview
                      {activeTab === 'overview' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 dark:bg-emerald-400" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab('materials')}
                      className={`pb-3 px-4 font-medium text-sm transition-colors relative ${
                        activeTab === 'materials' 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'
                      }`}
                    >
                      Materials
                      {activeTab === 'materials' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 dark:bg-emerald-400" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab('impact')}
                      className={`pb-3 px-4 font-medium text-sm transition-colors relative ${
                        activeTab === 'impact' 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'
                      }`}
                    >
                      Impact
                      {activeTab === 'impact' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 dark:bg-emerald-400" />
                      )}
                    </button>
                  </div>

                  {/* Tabs Content */}
                  <div className="flex-grow mb-8 min-h-[120px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-neutral-600 dark:text-neutral-300 leading-relaxed"
                      >
                        {activeTab === 'overview' && <p>{product.description}</p>}
                        {activeTab === 'materials' && <p>{product.materials}</p>}
                        {activeTab === 'impact' && <p>{product.impact}</p>}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors shadow-lg shadow-emerald-600/20 mt-auto"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
