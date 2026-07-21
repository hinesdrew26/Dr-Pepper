import { Reveal } from './Reveal';
import { MapPin, Search } from 'lucide-react';

export function Locator() {
  return (
    <section id="locator" className="py-24 bg-cream texture-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-maroon rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-maroon-dark/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="text-cream">
              <Reveal>
                <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-sm mb-4">
                  <MapPin size={18} />
                  Where to buy
                </div>
                <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 leading-tight">
                  Find the legend near you.
                </h2>
                <p className="text-lg text-cream/80 font-medium mb-8 max-w-md">
                  Available at grocery stores, convenience shops, and restaurants nationwide.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <form className="relative max-w-md mb-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-ink/40">
                    <Search size={20} />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter zip code or city"
                    className="w-full bg-cream text-ink px-12 py-4 rounded-xl font-medium focus:outline-none focus:ring-4 focus:ring-gold/30 shadow-inner"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 bg-maroon-dark hover:bg-maroon-hover text-cream font-bold px-6 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    Find
                  </button>
                </form>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-cream/60 uppercase tracking-wider">Or buy online:</span>
                  <a href="#" className="text-gold hover:text-white font-bold transition-colors underline underline-offset-4">
                    Shop Online Store
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Fake Map / Retailers Block */}
            <Reveal delay={0.2} direction="left">
              <div className="bg-cream p-8 rounded-2xl shadow-xl">
                <h3 className="font-display font-bold text-2xl text-maroon-dark mb-6">Popular Retailers</h3>
                <div className="grid grid-cols-2 gap-4">
                  {/* Retailer Chips */}
                  <div className="bg-cream-alt border border-maroon/10 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-white transition-colors cursor-pointer group">
                    <div className="w-12 h-4 bg-maroon/20 rounded-full mb-1 group-hover:bg-maroon/30 transition-colors"></div>
                    <span className="font-bold text-ink">SuperMart</span>
                    <span className="text-xs text-ink/60 font-medium">In Aisle 4</span>
                  </div>
                  
                  <div className="bg-cream-alt border border-maroon/10 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-white transition-colors cursor-pointer group">
                    <div className="w-10 h-10 bg-maroon/20 rounded-full mb-1 group-hover:bg-maroon/30 transition-colors"></div>
                    <span className="font-bold text-ink">CornerStore</span>
                    <span className="text-xs text-ink/60 font-medium">Fountain & Cans</span>
                  </div>

                  <div className="bg-cream-alt border border-maroon/10 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-white transition-colors cursor-pointer group">
                    <div className="w-8 h-8 bg-maroon/20 rotate-45 rounded mb-1 group-hover:bg-maroon/30 transition-colors"></div>
                    <span className="font-bold text-ink">Mega Grocery</span>
                    <span className="text-xs text-ink/60 font-medium">All Flavors</span>
                  </div>

                  <div className="bg-cream-alt border border-maroon/10 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-white transition-colors cursor-pointer group">
                    <div className="flex gap-1 mb-1">
                      <div className="w-4 h-6 bg-maroon/20 rounded group-hover:bg-maroon/30 transition-colors"></div>
                      <div className="w-4 h-6 bg-maroon/20 rounded group-hover:bg-maroon/30 transition-colors"></div>
                    </div>
                    <span className="font-bold text-ink">QuickStop</span>
                    <span className="text-xs text-ink/60 font-medium">Cold Vault</span>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}
