import { ShoppingCart, Search, Moon, Sun, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export function Header({ cartCount, onOpenCart, theme, toggleTheme, searchQuery, setSearchQuery }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const sections = ['home', 'shop', 'impact', 'about'];
      let current = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      
      if (window.scrollY === 0) current = 'home';
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        current = 'about'; // Handle bottom of page
      }
      
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F9FBF9]/80 dark:bg-[#061f14]/80 backdrop-blur-md shadow-sm border-b border-emerald-50 dark:border-emerald-900/50'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 emerald-gradient rounded-xl flex items-center justify-center shadow-sm">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-50">Ecomart</span>
        </div>

        <nav className="hidden md:flex items-center space-x-10">
          {['home', 'shop', 'impact', 'about'].map((section) => (
            <button 
              key={section}
              onClick={() => {
                if (section === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
                else scrollTo(section);
              }} 
              className={`capitalize pb-1 font-medium leaf-cursor transition-colors border-b-2 ${
                activeSection === section 
                  ? 'border-emerald-600 text-emerald-900 dark:text-emerald-400' 
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-300'
              }`}
            >
              {section}
            </button>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value) {
                  scrollTo('shop');
                }
              }}
              className="pl-9 pr-4 py-2 rounded-full bg-white dark:bg-neutral-800 border border-emerald-50 dark:border-neutral-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-48 lg:w-64 transition-all dark:text-white card-shadow"
            />
          </div>

          <button
            onClick={toggleTheme}
            className={`relative w-[60px] h-8 rounded-full transition-colors duration-300 flex items-center px-1 shadow-inner ${
              theme === 'dark' 
                ? 'bg-emerald-800 border-emerald-900 border' 
                : 'bg-emerald-50 border-emerald-200 border'
            }`}
            aria-label="Toggle theme"
          >
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 shadow-sm ${
                theme === 'dark' 
                  ? 'transform translate-x-[28px] bg-[#061f14]' 
                  : 'bg-white'
              }`}
            >
              {theme === 'dark' ? <Moon className="w-3 h-3 text-emerald-400" /> : <Sun className="w-3.5 h-3.5 text-emerald-600" />}
            </div>
          </button>

          <button
            onClick={onOpenCart}
            onMouseEnter={onOpenCart}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-neutral-800 transition-colors relative"
            aria-label="Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
