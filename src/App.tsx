import { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { Subscription } from './components/Subscription';
import { Shop } from './components/Shop';
import { Impact } from './components/Impact';
import { About } from './components/About';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { CheckoutModal } from './components/CheckoutModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_PRODUCTS } from './data';
import { CartItem, Product, RatingData } from './types';

export default function App() {
  // Theme
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('ecomart_theme', 'light');
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Products & Ratings
  const [ratings, setRatings] = useLocalStorage<RatingData[]>('ecomart_ratings', []);
  
  const products = useMemo(() => {
    return INITIAL_PRODUCTS.map(product => {
      const customRating = ratings.find(r => r.productId === product.id);
      if (customRating) {
        return {
          ...product,
          rating: customRating.averageRating,
          ratingCount: customRating.ratingCount
        };
      }
      return product;
    });
  }, [ratings]);

  const handleRateProduct = (productId: number, newRating: number) => {
    setRatings(currentRatings => {
      const existing = currentRatings.find(r => r.productId === productId);
      const product = INITIAL_PRODUCTS.find(p => p.id === productId)!;
      
      const oldCount = existing ? existing.ratingCount : product.ratingCount;
      const oldAverage = existing ? existing.averageRating : product.rating;
      
      const newCount = oldCount + 1;
      const newAverage = ((oldAverage * oldCount) + newRating) / newCount;

      const newRatingData = {
        productId,
        averageRating: Number(newAverage.toFixed(1)),
        ratingCount: newCount
      };

      if (existing) {
        return currentRatings.map(r => r.productId === productId ? newRatingData : r);
      } else {
        return [...currentRatings, newRatingData];
      }
    });
  };

  // Cart
  const [cart, setCart] = useLocalStorage<CartItem[]>('ecomart_cart', []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart(currentCart => {
      const existing = currentCart.find(item => item.product.id === product.id);
      if (existing) {
        return currentCart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    setCart(currentCart => 
      currentCart.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeItem = (productId: number) => {
    setCart(currentCart => currentCart.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState<CartItem[]>([]);

  const handleCheckout = () => {
    setPurchasedItems(cart);
    clearCart();
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#061f14] text-neutral-900 dark:text-neutral-100 font-sans selection:bg-emerald-200 dark:selection:bg-emerald-900 selection:text-emerald-900 dark:selection:text-emerald-50">
      <Header 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <main>
        <Hero onAddToCart={addToCart} />
        <Countdown />
        <Shop 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onViewDetails={setSelectedProduct}
          onAddToCart={addToCart}
          productsData={products}
        />
        <Impact />
        <Subscription />
        <About />
        <FAQ />
      </main>

      <Footer />

      {/* Modals & Drawers */}
      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        clearCart={clearCart}
        onCheckout={handleCheckout}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        purchasedItems={purchasedItems}
        onRateProduct={handleRateProduct}
      />
    </div>
  );
}
