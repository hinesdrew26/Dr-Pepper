import { Reveal } from './Reveal';
import { ArrowRight } from 'lucide-react';

const flavors = [
  {
    id: 'original',
    name: 'Original 23',
    description: 'The perfectly balanced blend of 23 signature flavors.',
    color: 'border-maroon',
    bgBadge: 'bg-maroon text-cream',
  },
  {
    id: 'cherry',
    name: 'Cherry Rush',
    description: 'Our classic legend with a bold punch of sweet cherry.',
    color: 'border-red-600',
    bgBadge: 'bg-red-600 text-white',
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    description: 'All 23 flavors, absolutely zero sugar. Zero compromise.',
    color: 'border-slate-800',
    bgBadge: 'bg-slate-800 text-white',
  },
  {
    id: 'cream',
    name: 'Cream Soda',
    description: 'A smooth, velvety twist of vanilla cream and 23 flavors.',
    color: 'border-[#D4B59E]',
    bgBadge: 'bg-[#D4B59E] text-maroon-dark',
  },
];

export function Flavors() {
  return (
    <section id="flavors" className="py-24 bg-cream-alt relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-maroon font-display font-bold text-4xl sm:text-5xl mb-4">
                Pick Your Legend
              </h2>
              <p className="text-lg text-ink/70 font-medium max-w-xl">
                Whether you like it classic, zero sugar, or with a twist, there's a legend for everyone.
              </p>
            </div>
            <a href="#locator" className="hidden md:inline-flex items-center gap-2 font-bold text-maroon hover:text-maroon-hover transition-colors group">
              See All Flavors
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </Reveal>

        {/* Carousel for mobile, Grid for desktop */}
        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 snap-x snap-mandatory hide-scrollbar">
          {flavors.map((flavor, index) => (
            <Reveal key={flavor.id} delay={0.1 * index} className="min-w-[280px] sm:min-w-0 snap-center">
              <div className={`bg-cream rounded-2xl p-6 sm:p-8 border-t-8 ${flavor.color} shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col`}>
                
                {/* Visual Placeholder for Can */}
                <div className="w-full aspect-[2/3] bg-ink/5 rounded-xl mb-6 relative overflow-hidden flex items-center justify-center group">
                  <div className={`absolute top-4 left-4 ${flavor.bgBadge} text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide`}>
                    {flavor.name.split(' ')[0]}
                  </div>
                  
                  {/* Abstract Can Shape */}
                  <div className={`w-16 h-32 rounded-lg bg-gradient-to-br from-white/40 to-transparent ${flavor.bgBadge} shadow-inner`}></div>
                  
                  <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/5 transition-colors"></div>
                </div>

                <h3 className="text-2xl font-display font-bold text-ink mb-2">
                  {flavor.name}
                </h3>
                <p className="text-ink/70 font-medium mb-6 flex-grow">
                  {flavor.description}
                </p>
                
                <a 
                  href="#locator"
                  className="inline-flex items-center gap-2 font-bold text-sm text-maroon group-hover:text-maroon-hover transition-colors mt-auto w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon rounded"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
