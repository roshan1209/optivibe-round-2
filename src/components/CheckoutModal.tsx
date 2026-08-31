import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle } from 'lucide-react';
import { CartItem } from '../types';
import { RatingLeaves } from './RatingLeaves';
import { useState, useEffect } from 'react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchasedItems: CartItem[];
  onRateProduct: (productId: number, rating: number) => void;
}

export function CheckoutModal({ isOpen, onClose, purchasedItems, onRateProduct }: CheckoutModalProps) {
  const [userRatings, setUserRatings] = useState<Record<number, number>>({});

  useEffect(() => {
    if (isOpen) {
      setUserRatings({});
    }
  }, [isOpen]);

  const handleRate = (productId: number, rating: number) => {
    if (userRatings[productId]) return;
    setUserRatings(prev => ({ ...prev, [productId]: rating }));
    onRateProduct(productId, rating);
  };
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
              className="bg-white dark:bg-neutral-900 w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              <div className="p-8 md:p-12 text-center bg-emerald-50 dark:bg-emerald-900/20 relative">
                <button
                  onClick={onClose}
                  className="absolute right-6 top-6 p-2 text-emerald-700/50 hover:text-emerald-700 dark:text-emerald-300/50 dark:hover:text-emerald-300 transition-colors rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold text-emerald-900 dark:text-emerald-50 mb-2">
                  Order Purchased!
                </h2>
                <p className="text-emerald-700 dark:text-emerald-200">
                  Thank you for choosing sustainable products.
                </p>
              </div>

              <div className="p-8 md:p-12 overflow-y-auto flex-1">
                <h3 className="font-bold text-xl text-neutral-900 dark:text-white mb-6">
                  Help us improve
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-8">
                  How would you rate the products you just purchased? Your feedback helps the community make greener choices.
                </p>

                <div className="space-y-8">
                  {purchasedItems.map((item) => (
                    <div key={item.product.id} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 text-center sm:text-left">
                        <h4 className="font-medium text-neutral-900 dark:text-white mb-1">
                          How was your {item.product.name}?
                        </h4>
                        <div className="flex justify-center sm:justify-start">
                          <RatingLeaves 
                            rating={userRatings[item.product.id] || 0} 
                            interactive={!userRatings[item.product.id]} 
                            onRate={(rating) => handleRate(item.product.id, rating)}
                            className="scale-125 origin-left mt-2"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <button
                    onClick={onClose}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors"
                  >
                    Done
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
