import { motion } from 'motion/react';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-maroon bubble-bg texture-bg">
      <div className="absolute inset-0 bg-maroon/20 mix-blend-multiply pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left text-cream max-w-2xl mx-auto lg:mx-0">
            <Reveal>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[1.05] tracking-tight mb-6">
                23 flavors.<br />
                <span className="text-gold">One legend.</span>
              </h1>
            </Reveal>
            
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-cream/90 mb-10 max-w-lg mx-auto lg:mx-0">
                The unapologetically bold taste that's been breaking the rules since 1885.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
                <a 
                  href="#locator"
                  className="w-full sm:w-auto bg-gold hover:bg-gold-hover text-maroon-dark font-bold text-lg py-4 px-8 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold flex items-center justify-center min-h-[44px]"
                >
                  Find It Near You
                </a>
                <a 
                  href="#flavors"
                  className="w-full sm:w-auto bg-transparent border-2 border-cream/30 hover:border-cream text-cream font-bold text-lg py-4 px-8 rounded-lg transition-all hover:bg-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream flex items-center justify-center min-h-[44px]"
                >
                  Explore Flavors
                </a>
              </div>
            </Reveal>

            {/* Trust Bar */}
            <Reveal delay={0.3}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-cream/80 text-sm font-semibold uppercase tracking-wider border-t border-cream/20 pt-8">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  Since 1885
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  23 Flavors
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  America's Oldest
                </div>
              </div>
            </Reveal>
          </div>

          {/* Floating Product Graphic */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full flex items-center justify-center">
            <Reveal delay={0.2} direction="left" className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ 
                  y: [-10, 10, -10],
                  rotate: [-1, 2, -1]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 6, 
                  ease: "easeInOut" 
                }}
                className="relative z-10 w-48 sm:w-64 lg:w-80 h-96 sm:h-[32rem] bg-maroon-dark rounded-[40px] shadow-2xl border-4 border-maroon flex items-center justify-center overflow-hidden"
              >
                {/* Abstract Can/Bottle Representation */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                <div className="absolute top-0 left-0 w-full h-1/4 bg-maroon-darker/50"></div>
                
                <div className="w-32 h-32 rounded-full border-4 border-gold/30 flex items-center justify-center z-10">
                   <div className="text-gold font-display font-black text-6xl">23</div>
                </div>

                {/* Highlights */}
                <div className="absolute top-0 left-4 w-4 h-full bg-white/10 blur-md"></div>
              </motion.div>
            </Reveal>

            {/* Background decorative circles */}
            <motion.div 
              animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] lg:w-[600px] aspect-square rounded-full border border-gold/20"
            ></motion.div>
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.15, 0.05] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[350px] lg:w-[500px] aspect-square rounded-full border border-gold/10"
            ></motion.div>
          </div>

        </div>
      </div>
      
      {/* Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 transform translate-y-[1px]">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-20 text-cream">
          <path d="M0,0 C240,100 480,100 720,50 C960,0 1200,0 1440,50 L1440,100 L0,100 Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
}
