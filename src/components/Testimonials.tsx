import { Reveal } from './Reveal';
import { Star } from 'lucide-react';

const quotes = [
  {
    id: 1,
    text: "I don't know what the 23 flavors are, and frankly, I don't care. It's the only soda I drink.",
    author: "Marcus T.",
    label: "Fan since '09"
  },
  {
    id: 2,
    text: "Nothing hits quite like an ice-cold legend on a hot afternoon. The Cherry Rush is next level.",
    author: "Sarah J.",
    label: "Flavor Explorer"
  },
  {
    id: 3,
    text: "It's not trying to be cola. It's just being awesome. Been drinking it since I was a kid.",
    author: "David R.",
    label: "Lifelong Pepper"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-maroon text-cream overflow-hidden texture-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4 text-gold">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} fill="currentColor" size={24} />
              ))}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Loved by millions.</h2>
            <p className="text-cream/80 font-medium">Don't just take our word for it.</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((quote, index) => (
            <Reveal key={quote.id} delay={0.1 * index}>
              <div className="bg-maroon-dark/50 backdrop-blur border border-maroon-hover p-8 rounded-2xl h-full flex flex-col relative">
                <span className="absolute top-4 left-4 text-gold/20 font-display text-8xl leading-none">"</span>
                <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 relative z-10 pt-4">
                  {quote.text}
                </p>
                <div className="mt-auto relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-maroon-hover rounded-full flex items-center justify-center font-display font-bold text-xl text-gold">
                    {quote.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{quote.author}</div>
                    <div className="text-sm text-gold">{quote.label}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* UGC Grid Placeholder */}
        <Reveal delay={0.3}>
          <div className="mt-20 pt-16 border-t border-maroon-hover">
            <h3 className="text-center font-display font-bold text-2xl mb-8">Spotted in the wild</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-maroon-dark rounded-xl flex items-center justify-center group overflow-hidden relative">
                   <div className="absolute inset-0 bg-maroon-hover/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="font-bold text-sm bg-maroon px-3 py-1 rounded-full border border-maroon-dark">@pepfan_{i}</span>
                   </div>
                   <div className="w-12 h-12 rounded bg-gold/10 rotate-12"></div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
