import { Reveal } from './Reveal';

export function Story() {
  return (
    <section id="story" className="py-20 lg:py-32 bg-cream relative z-10 texture-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <h2 className="text-maroon font-display font-bold text-4xl sm:text-5xl mb-8">
            Born in a pharmacy. Perfected in a can.
          </h2>
        </Reveal>
        
        <Reveal delay={0.1}>
          <p className="text-xl md:text-2xl text-ink/80 leading-relaxed font-medium mb-16">
            In 1885, a pharmacist in Waco, Texas mixed 23 distinct flavors to capture the smell of his pharmacy. The result? A perfectly balanced, inexplicably delicious beverage that defies categorization. It's not a cola. It's not a root beer. It's entirely its own thing.
          </p>
        </Reveal>

        {/* CSS Timeline Graphic */}
        <Reveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-between relative mt-12 px-4 sm:px-12">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-maroon/20 -translate-y-1/2 hidden sm:block"></div>
            
            {/* Timeline Nodes */}
            <div className="relative z-10 flex flex-col items-center mb-8 sm:mb-0 bg-cream p-2">
              <div className="w-4 h-4 rounded-full bg-maroon mb-4 ring-4 ring-cream"></div>
              <span className="font-display font-bold text-2xl text-maroon mb-1">1885</span>
              <span className="text-sm font-semibold uppercase tracking-widest text-ink/60">The Origin</span>
            </div>

            <div className="relative z-10 flex flex-col items-center mb-8 sm:mb-0 bg-cream p-2">
              <div className="w-4 h-4 rounded-full bg-gold mb-4 ring-4 ring-cream"></div>
              <span className="font-display font-bold text-2xl text-gold-hover mb-1">1904</span>
              <span className="text-sm font-semibold uppercase tracking-widest text-ink/60">World's Fair</span>
            </div>

            <div className="relative z-10 flex flex-col items-center bg-cream p-2">
              <div className="w-4 h-4 rounded-full bg-maroon mb-4 ring-4 ring-cream"></div>
              <span className="font-display font-bold text-2xl text-maroon mb-1">Today</span>
              <span className="text-sm font-semibold uppercase tracking-widest text-ink/60">A Global Legend</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
