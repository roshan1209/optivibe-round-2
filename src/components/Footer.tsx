import { Leaf, Twitter, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#0B150B] pt-16 border-t border-emerald-50 dark:border-emerald-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1 */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 emerald-gradient rounded-xl flex items-center justify-center shadow-sm">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-50">Ecomart</span>
            </div>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-xs text-sm">
              Sustainable products for a greener everyday life. Shop better, live sustainability.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-emerald-950 dark:text-white font-bold mb-6 uppercase tracking-wider text-xs">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-500 hover:text-emerald-600 transition-colors ">Home</button></li>
              <li><button onClick={() => scrollTo('shop')} className="text-gray-500 hover:text-emerald-600 transition-colors ">Shop</button></li>
              <li><button onClick={() => scrollTo('impact')} className="text-gray-500 hover:text-emerald-600 transition-colors ">Impact</button></li>
              <li><button onClick={() => scrollTo('about')} className="text-gray-500 hover:text-emerald-600 transition-colors ">About</button></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-emerald-950 dark:text-white font-bold mb-6 uppercase tracking-wider text-xs">Help</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-gray-500 hover:text-emerald-600 transition-colors ">FAQ</a></li>
              <li><a href="#" className="text-gray-500 hover:text-emerald-600 transition-colors ">Shipping</a></li>
              <li><a href="#" className="text-gray-500 hover:text-emerald-600 transition-colors ">Returns</a></li>
              <li><a href="#" className="text-gray-500 hover:text-emerald-600 transition-colors ">Contact</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-emerald-950 dark:text-white font-bold mb-6 uppercase tracking-wider text-xs">Stay Connected</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full hover:bg-emerald-600 hover:text-white transition-colors ">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full hover:bg-emerald-600 hover:text-white transition-colors ">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full hover:bg-emerald-600 hover:text-white transition-colors ">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-neutral-500">
              Join our newsletter for updates.
            </p>
          </div>

        </div>

        <div className="pt-6 pb-6 border-t border-emerald-50 dark:border-emerald-900/30 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-[11px] uppercase tracking-widest text-gray-400 dark:text-gray-500 gap-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8">
            <div className="flex items-center gap-2"><span className="text-emerald-600 dark:text-emerald-400 font-bold">12,480kg</span> Carbon Avoided</div>
            <div className="flex items-center gap-2"><span className="text-emerald-600 dark:text-emerald-400 font-bold">8,920kg</span> Plastic Reduced</div>
            <div className="flex items-center gap-2"><span className="text-emerald-600 dark:text-emerald-400 font-bold">4,280</span> Trees Supported</div>
          </div>
          <div>© 2026 Ecomart • Sustainable Choice</div>
        </div>
      </div>
    </footer>
  );
}
