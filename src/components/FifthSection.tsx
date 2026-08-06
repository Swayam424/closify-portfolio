import React from 'react';
import { ShieldCheck, UserCheck, Sparkles, Compass, Car, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const FifthSection: React.FC = () => {
  const leftCards = [
    {
      id: 'concierge',
      badge: '24/7 Concierge',
      title: 'Personal Local Host',
      description: 'Direct WhatsApp access to your dedicated local insider for instant table reservations, translation help, and spot-on neighborhood advice.',
      icon: <UserCheck className="w-5 h-5 text-white/90" />,
      detail: 'Instant Response',
    },
    {
      id: 'access',
      badge: 'VIP Priority',
      title: 'Skip-the-Line Access',
      description: 'Bypass long queues at the Louvre, Musée d’Orsay, and Versailles with pre-reserved timed tickets and dedicated fast-track entrance passes.',
      icon: <Sparkles className="w-5 h-5 text-white/90" />,
      detail: 'Fast-Track Entry',
    },
  ];

  const rightCards = [
    {
      id: 'secrets',
      badge: 'Handpicked',
      title: 'Secret Parisian Gems',
      description: 'Discover quiet courtyards, subterranean wine cellars, private rooftop viewpoints, and artisan bakeries known only to true locals.',
      icon: <Compass className="w-5 h-5 text-white/90" />,
      detail: 'Insider Spots',
    },
    {
      id: 'transfers',
      badge: 'Zero Stress',
      title: 'Seamless Private Transfers',
      description: 'Door-to-door private drivers from CDG & Orly airports or train stations straight to your hotel with full luggage assistance.',
      icon: <Car className="w-5 h-5 text-white/90" />,
      detail: 'Chauffeur Care',
    },
  ];

  return (
    <section className="w-full bg-transparent text-white py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden font-['DM_Sans',sans-serif] border-t border-white/10">
      {/* Background subtle radial ambient light */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] rounded-full blur-[150px] pointer-events-none opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.25) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141518]/90 border border-white/20 backdrop-blur-md mb-6 shadow-xl"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-white/90" />
            <span className="text-xs font-medium text-white/90 tracking-wide font-['DM_Sans']">
              Tailored Experience
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.12] mb-4 select-none"
          >
            Your Unforgettable Journey.{' '}
            <span className="font-['Instrument_Serif',serif] italic font-normal text-white block mt-1">
              Crafted with Precision.
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-white/70 font-normal leading-relaxed max-w-lg mx-auto"
          >
            Four pillars of exceptional travel designed to make every second in Paris feel effortless and extraordinary.
          </motion.p>
        </div>

        {/* 3-Column Layout: 2 Cards Left, Central Reserved Empty Space, 2 Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          
          {/* Left Side: 2 Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
            {leftCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="designer-card relative rounded-[22px] p-6 bg-transparent border border-white/15 hover:border-white/35 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-xl h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/90 shrink-0 group-hover:scale-105 transition-transform shadow-md">
                      {card.icon}
                    </div>
                    <span className="text-[11px] font-medium tracking-wide px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white tracking-[-0.01em] mb-2 group-hover:translate-x-0.5 transition-transform">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/60 group-hover:text-white transition-colors">
                  <span>{card.detail}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Central Column: COMPLETELY EMPTY RESERVED SPACE */}
          <div className="lg:col-span-4 hidden lg:flex items-center justify-center min-h-[360px] relative pointer-events-none" aria-hidden="true">
            {/* Strictly empty space reserved for future visual component */}
          </div>

          {/* Right Side: 2 Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
            {rightCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="designer-card relative rounded-[22px] p-6 bg-transparent border border-white/15 hover:border-white/35 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-xl h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/90 shrink-0 group-hover:scale-105 transition-transform shadow-md">
                      {card.icon}
                    </div>
                    <span className="text-[11px] font-medium tracking-wide px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white tracking-[-0.01em] mb-2 group-hover:translate-x-0.5 transition-transform">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/60 group-hover:text-white transition-colors">
                  <span>{card.detail}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
