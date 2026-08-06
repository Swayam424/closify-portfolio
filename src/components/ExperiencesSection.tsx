import React from 'react';
import { Landmark, Coffee, Palette, Moon, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const ExperiencesSection: React.FC = () => {
  const experiences = [
    {
      id: 'iconic',
      emoji: '🗼',
      title: 'Iconic Paris',
      subtitle: 'Landmarks & Monuments',
      description: 'See the Eiffel Tower, Arc de Triomphe, Louvre, and other timeless landmarks.',
      icon: <Landmark className="w-4 h-4 text-white" />,
    },
    {
      id: 'life',
      emoji: '🥐',
      title: 'Parisian Life',
      subtitle: 'Cafés & Neighborhoods',
      description: 'Explore charming neighborhoods, local cafés, bakeries, markets, and hidden streets.',
      icon: <Coffee className="w-4 h-4 text-white" />,
    },
    {
      id: 'art',
      emoji: '🎨',
      title: 'Art & Culture',
      subtitle: 'Museums & Galleries',
      description: 'Step into world-class museums, historic galleries, and the artistic soul of Paris.',
      icon: <Palette className="w-4 h-4 text-white" />,
    },
    {
      id: 'night',
      emoji: '🌙',
      title: 'Paris After Dark',
      subtitle: 'Illuminated Evenings',
      description: 'Experience illuminated monuments, riverside walks, elegant dinners, and the city after sunset.',
      icon: <Moon className="w-4 h-4 text-white" />,
    },
  ];

  return (
    <section className="w-full bg-transparent text-white py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden font-['DM_Sans',sans-serif] border-t border-white/10">
      {/* Background ambient lighting in pure white */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.25) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        {/* Top Badge Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141518]/90 border border-white/20 backdrop-blur-md mb-8 shadow-xl"
        >
          <Sparkles className="w-3.5 h-3.5 text-white/90" />
          <span className="text-xs font-medium text-white/90 tracking-wide font-['DM_Sans']">
            Curated Experiences
          </span>
        </motion.div>

        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-4 select-none"
          >
            Find Your Way Through the{' '}
            <span className="font-['Instrument_Serif',serif] italic font-normal text-white">
              City of Light.
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-white/70 font-normal leading-relaxed max-w-xl mx-auto"
          >
            Explore Paris through curated journeys designed around how you want to experience the capital.
          </motion.p>
        </div>

        {/* 4 Cards Grid Layout (Matching Designer Card Aesthetics) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-14 w-full max-w-6xl">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="designer-card relative rounded-[22px] p-6 bg-transparent border border-white/15 hover:border-white/35 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-xl"
            >
              <div>
                {/* Header Row: Emoji & Subtitle Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-md">
                    {exp.emoji}
                  </div>
                  <span className="text-[11px] font-medium tracking-wide px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
                    {exp.subtitle}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white tracking-[-0.01em] mb-2 group-hover:translate-x-0.5 transition-transform">
                  {exp.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-white/70 font-normal leading-relaxed">
                  {exp.description}
                </p>
              </div>

              {/* Bottom Footer Action */}
              <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/60 group-hover:text-white transition-colors">
                <span className="flex items-center gap-1.5">
                  {exp.icon}
                  <span>View Journey Details</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
