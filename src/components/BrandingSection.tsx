import React from 'react';
import { Mouse, ArrowUpRight, Sparkles, Disc, Shield, Moon, Compass, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface BrandingSectionProps {
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2Italic?: string;
  paragraph1?: string;
  paragraph2?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export const BrandingSection: React.FC<BrandingSectionProps> = ({
  badgeText = "Discover Paris",
  headlineLine1 = "A City That",
  headlineLine2Italic = "Stays With You.",
  paragraph1 = "Paris is more than landmarks and postcards. It’s the aroma of fresh croissants drifting through a quiet street, the sound of cafés coming alive in the morning, and golden light falling across centuries-old architecture.",
  paragraph2 = "Whether you're visiting for the first time or returning for something new, Paris always has another story to tell.",
  ctaPrimary = "Plan Your Trip",
  ctaSecondary = "Explore Journeys",
}) => {
  return (
    <section className="w-full bg-transparent text-white py-20 px-4 sm:px-6 md:px-12 relative overflow-hidden font-['DM_Sans',sans-serif] border-t border-white/10">
      {/* Background Smoky Waves / Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 40%, transparent 70%)'
          }}
        />
        {/* Organic Smoky Wave SVG background overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-25" preserveAspectRatio="none" viewBox="0 0 1200 600">
          <path 
            d="M -100,300 C 200,100 400,500 700,200 C 1000,-100 1100,400 1300,250 L 1300,600 L -100,600 Z" 
            fill="url(#smokeGradient)" 
          />
          <defs>
            <linearGradient id="smokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#888888" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Top Badge Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141518]/90 border border-white/20 backdrop-blur-md mb-8 shadow-xl"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-white/90 tracking-wide font-['DM_Sans',sans-serif]">
            {badgeText}
          </span>
        </motion.div>

        {/* Main Headline with Italic Display Font */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 max-w-4xl"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white font-medium leading-[1.08] select-none">
            <div className="font-['DM_Sans',sans-serif] font-normal">{headlineLine1}</div>
            <div className="font-['Instrument_Serif',serif] italic font-normal text-white mt-1 sm:mt-2 tracking-normal">
              {headlineLine2Italic}
            </div>
          </h2>
        </motion.div>

        {/* Paragraphs in DM Sans font with white text */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto mb-10 space-y-4 font-['DM_Sans',sans-serif] text-white/85 text-base sm:text-lg md:text-xl font-normal leading-relaxed tracking-[-0.01em]"
        >
          <p className="text-white/90">{paragraph1}</p>
          <p className="text-white/75 text-sm sm:text-base md:text-lg">{paragraph2}</p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16 font-['DM_Sans',sans-serif]"
        >
          <button className="px-6 py-3.5 rounded-2xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center gap-2 group cursor-pointer">
            <span>{ctaPrimary}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <button className="px-6 py-3.5 rounded-2xl bg-[#141518]/80 border border-white/20 text-white font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-md cursor-pointer">
            {ctaSecondary}
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-3 text-xs text-white/50 font-normal mb-20 tracking-wide"
        >
          <span>Scroll down</span>
          <div className="w-6 h-9 rounded-full border border-white/20 flex items-start justify-center p-1">
            <motion.div 
              className="w-1 h-2 rounded-full bg-white/80"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span>to see projects</span>
        </motion.div>

        {/* Brand Logos Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-8 items-center justify-items-center opacity-85 hover:opacity-100 transition-opacity"
        >
          {/* Logo 1: Opal */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <Disc className="w-5 h-5 text-white/70 group-hover:rotate-45 transition-transform" />
            <span className="text-lg font-semibold tracking-tight">Opal</span>
          </div>

          {/* Logo 2: Dune */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <Moon className="w-5 h-5 text-white/70 group-hover:scale-110 transition-transform" />
            <span className="text-lg font-semibold tracking-tight">Dune</span>
          </div>

          {/* Logo 3: Oasis */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <span className="text-lg font-bold tracking-wider uppercase font-['DM_Sans']">Oasis</span>
          </div>

          {/* Logo 4: Asterisk */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <span className="text-xl font-bold text-white/80 group-hover:rotate-90 transition-transform duration-300">✱</span>
            <span className="text-lg font-semibold tracking-tight">Asterisk</span>
          </div>

          {/* Logo 5: Zenith */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <Star className="w-5 h-5 text-white/70 group-hover:scale-110 transition-transform" />
            <span className="text-lg font-semibold tracking-tight">Zenith</span>
          </div>

          {/* Logo 6: Lumina */}
          <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group">
            <Sparkles className="w-5 h-5 text-white/70 group-hover:rotate-12 transition-transform" />
            <span className="text-lg font-semibold tracking-tight">Lumina</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
