import React, { useState, useRef } from 'react';
import { BannerContainer } from './components/BannerContainer';
import { BrandingSection } from './components/BrandingSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { ServicesSection } from './components/ServicesSection';
import { FifthSection } from './components/FifthSection';
import { ScrollBackground } from './components/ScrollBackground';
import { BannerData, ColorTheme } from './types';

const INITIAL_BANNER_DATA: BannerData = {
  mainTitlePart1: "Paris, The Way It’s",
  mainTitlePart2Prefix: "Meant to Be",
  mainTitlePart2Suffix: "Experienced.",
  subtitle: "From quiet mornings along the Seine to unforgettable nights beneath the Eiffel Tower, discover Paris through thoughtfully crafted journeys designed around you.",
  cards: {
    card1: {
      gaugePercentage: 96,
      searchPlaceholder: "Explore Paris...",
      title: "See Paris Differently",
      description: "From timeless landmarks to hidden streets, discover the city beyond the postcard.",
    },
    card2: {
      title: "Your Paris, Your Way",
      description: "Thoughtfully crafted experiences designed around how you want to explore the City of Light.",
    },
    card3: {
      priorityCount: "04",
      title: "Curated Experiences",
      description: "Boutique stays, private guided walks, and priority access to Paris' finest cultural treasures.",
    },
  },
};

export default function App() {
  const [bannerData] = useState<BannerData>(INITIAL_BANNER_DATA);
  const [theme] = useState<ColorTheme>('pure-white');
  const bannerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="bg-transparent text-white selection:bg-white selection:text-black font-['DM_Sans',sans-serif]">
      <ScrollBackground />

      {/* Hero viewport — title + subtitle fills full screen */}
      <section className="h-screen flex flex-col items-center justify-center px-12 text-center overflow-hidden">
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center mt-8 relative -left-16">
          <h1
            className="font-medium text-white select-none leading-[1.1] mb-5"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', letterSpacing: '-0.02em' }}
          >
            <span className="block font-['DM_Sans',sans-serif] font-normal">Paris, The Way It's</span>
            <span className="block font-['Instrument_Serif',serif] italic font-normal">Meant to Be Experienced.</span>
          </h1>
          <p
            className="text-white/80 font-normal leading-relaxed mx-auto"
            style={{ fontSize: 'clamp(0.8rem, 1.1vw, 0.95rem)', maxWidth: '45ch' }}
          >
            {bannerData.subtitle}
          </p>
          {/* Scroll cue */}
          <div className="mt-8 flex flex-col items-center gap-2 text-white/40 text-[9px] tracking-[0.2em] uppercase">
            <span>Scroll to explore</span>
            <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* Cards section — pushed below the hero so they don't block the animation */}
      <section className="w-full px-4 sm:px-6 md:px-12 pb-20">
        <BannerContainer
          data={bannerData}
          theme={theme}
          containerRef={bannerRef}
        />
      </section>

      {/* Second Section: Branding / Hero Highlight with Italic Display Font & Logos */}
      <BrandingSection />

      {/* Third Section: Find Your Way Through the City of Light (4 Experience Cards) */}
      <ExperiencesSection />

      {/* Fourth Section: You Dream. We Take Care of the Rest (Services Hub Architecture) */}
      <ServicesSection />

      {/* Fifth Section: 4 Cards with Reserved Central Visual Space */}
      <FifthSection />

      {/* Footer minimal info */}
      <footer className="w-full py-4 text-center text-xs text-white/50 border-t border-white/10">
        Paris Journeys • A City of Light Experience
      </footer>
    </div>
  );
}
