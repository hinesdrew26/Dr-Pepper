import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ink text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Social */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-6 group inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon rounded">
              <div className="w-8 h-8 rounded-full bg-maroon flex items-center justify-center font-display font-bold text-sm text-cream">
                23
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                The Legend
              </span>
            </a>
            <p className="text-cream/60 text-sm leading-relaxed mb-6 font-medium">
              23 flavors. One legend. Always original since 1885. The unmistakable taste that stands alone.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="text-cream/60 hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded p-1">
                <Instagram size={24} />
              </a>
              <a href="#" aria-label="Twitter" className="text-cream/60 hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded p-1">
                <Twitter size={24} />
              </a>
              <a href="#" aria-label="Facebook" className="text-cream/60 hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded p-1">
                <Facebook size={24} />
              </a>
              <a href="#" aria-label="YouTube" className="text-cream/60 hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded p-1">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Column 2: Flavors */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-gold">Flavors</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Original 23</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Cherry Rush</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Zero Sugar</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Cream Soda</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-gold">Support</h4>
            <ul className="space-y-4">
              <li><a href="#locator" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Store Locator</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Contact Us</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">FAQ</a></li>
              <li><a href="#" className="text-cream/70 hover:text-white transition-colors font-medium text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Rewards Help</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Mini */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-gold">Stay in the loop</h4>
            <p className="text-cream/60 text-sm mb-4 font-medium">Get the latest drops and legend lore.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input 
                type="email" 
                id="footer-email"
                placeholder="Email address" 
                className="bg-cream/10 border border-cream/20 text-cream px-3 py-2 rounded font-medium text-sm w-full focus:outline-none focus:border-gold transition-colors placeholder:text-cream/40"
              />
              <button 
                type="submit" 
                className="bg-gold hover:bg-gold-hover text-ink font-bold px-4 py-2 rounded text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/40 font-medium">
          <p>&copy; {new Date().getFullYear()} The Legend Beverage Co. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-cream transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Terms of Service</a>
            <a href="#" className="hover:text-cream transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded">Accessibility</a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-cream/30 uppercase tracking-widest border border-cream/10 p-2 rounded max-w-fit mx-auto">
          Please enjoy responsibly. Contains Caffeine.
        </div>
      </div>
    </footer>
  );
}
