/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Flavors } from './components/Flavors';
import { Testimonials } from './components/Testimonials';
import { Rewards } from './components/Rewards';
import { Locator } from './components/Locator';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      {/* 1. STICKY NAV BAR */}
      <Navbar />

      <main>
        {/* 2. HERO SECTION */}
        <Hero />

        {/* 3. BRAND STORY STRIP */}
        <Story />

        {/* 4. FLAVOR SHOWCASE */}
        <Flavors />

        {/* 5. SOCIAL PROOF / TESTIMONIAL BAND */}
        <Testimonials />

        {/* 6. REWARDS / EMAIL CAPTURE SECTION */}
        <Rewards />

        {/* 7. WHERE TO BUY / STORE LOCATOR */}
        <Locator />
      </main>

      {/* 8. FOOTER */}
      <Footer />
    </div>
  );
}
