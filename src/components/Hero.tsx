import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data';
import { Product } from '../types';

interface HeroProps {
  onAddToCart?: (product: Product) => void;
}

export function Hero({ onAddToCart }: HeroProps) {
  const featuredProduct = INITIAL_PRODUCTS.find(p => p.id === 2);

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToImpact = () => {
    document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-emerald-50 dark:bg-emerald-900/20 p-10 lg:p-14 rounded-[40px] flex flex-col justify-center border border-emerald-100 dark:border-emerald-800/50 relative overflow-hidden"
        >
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-emerald-200/40 dark:bg-emerald-500/10 rounded-full blur-3xl"></div>
          
          <h1 className="text-5xl lg:text-6xl font-bold text-emerald-950 dark:text-white leading-[1.1] mb-6 relative z-10">
            Shop better. <br />
            <span className="text-emerald-600">Live sustainability.</span>
          </h1>
          <p className="text-emerald-800/70 dark:text-emerald-100/70 text-lg mb-10 leading-relaxed max-w-md relative z-10">
            Discover thoughtfully made products inspired by nature — designed to make everyday choices better for the planet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <button 
              onClick={scrollToShop}
              className="px-8 py-4 emerald-gradient text-white font-semibold rounded-full shadow-lg shadow-emerald-200/50 hover:brightness-110 transition-all "
            >
              Shop Products
            </button>
            <button 
              onClick={scrollToImpact}
              className="px-8 py-4 bg-white dark:bg-neutral-800 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-700 font-semibold rounded-full hover:bg-emerald-50 dark:hover:bg-neutral-700 transition-all "
            >
              Explore Our Impact
            </button>
          </div>
        </motion.div>

        {/* Right Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-white dark:bg-neutral-800 rounded-[40px] overflow-hidden card-shadow border border-emerald-50 dark:border-neutral-700 min-h-[400px] lg:min-h-full flex items-center justify-center group"
        >
          <img 
            src="/milk-bottle.jpg" 
            alt="Milk Bottle Illustration" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-end p-8" />
          <div className="absolute bottom-8 left-8 right-8 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md p-4 rounded-2xl border border-emerald-50 dark:border-neutral-700 flex justify-between items-center group/card">
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-1">Featured Product</p>
              <h3 className="font-bold text-emerald-950 dark:text-white">{featuredProduct?.name || "Palm Leaf Storage Basket"}</h3>
            </div>
            {featuredProduct && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart?.(featuredProduct);
                }}
                className="w-12 h-12 emerald-gradient rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-200/50 hover:scale-105 transition-transform "
                title="Add to Cart"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
