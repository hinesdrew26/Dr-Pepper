import { useState } from 'react';
import { Reveal } from './Reveal';
import { CheckCircle2 } from 'lucide-react';

export function Rewards() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <section id="rewards" className="py-24 bg-gold relative overflow-hidden">
      {/* Decorative large text background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
        <span className="font-display font-black text-[20vw] leading-none whitespace-nowrap text-maroon-dark">THE PEPPER CLUB</span>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <Reveal>
          <div className="inline-block bg-maroon text-cream font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-widest mb-6">
            Rewards Program
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-maroon-dark mb-6">
            Join The Club. <br/>Perks on us.
          </h2>
          <p className="text-xl text-maroon-dark/80 font-medium mb-10 max-w-2xl mx-auto">
            Get exclusive flavors, early access to merch, and points for every legend you enjoy.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {status === 'success' ? (
            <div className="bg-cream/40 backdrop-blur-sm p-8 rounded-2xl max-w-md mx-auto border border-maroon/10 flex flex-col items-center">
              <CheckCircle2 className="w-16 h-16 text-maroon mb-4" />
              <h3 className="text-2xl font-display font-bold text-maroon-dark mb-2">You're in!</h3>
              <p className="text-maroon-dark/70 font-medium">
                Check your inbox for your welcome bonus.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'submitting'}
                  className="flex-grow px-5 py-4 rounded-lg bg-cream text-ink placeholder:text-ink/40 font-medium focus:outline-none focus:ring-4 focus:ring-maroon/20 border-2 border-transparent focus:border-maroon transition-all shadow-sm disabled:opacity-70"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-maroon hover:bg-maroon-hover text-cream font-bold py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon disabled:opacity-70 whitespace-nowrap min-h-[44px]"
                >
                  {status === 'submitting' ? 'Joining...' : 'Sign Up'}
                </button>
              </div>
              <p className="text-sm text-maroon-dark/60 mt-4 font-medium">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
