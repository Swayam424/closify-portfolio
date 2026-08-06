import React from 'react';
import { Compass, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { ColorTheme } from '../types';

interface BannerHeaderProps {
  mainTitlePart1: string;
  mainTitlePart2Prefix: string;
  mainTitlePart2Suffix: string;
  subtitle: string;
  theme: ColorTheme;
}

export const BannerHeader: React.FC<BannerHeaderProps> = ({
  mainTitlePart1,
  mainTitlePart2Prefix,
  mainTitlePart2Suffix,
  subtitle,
  theme,
}) => {
  const isEmerald = theme === 'emerald';

  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto px-4 mb-10 md:mb-14">
      {/* Main Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] text-white leading-[1.12] mb-4 select-none">
        <div className="text-white drop-shadow-sm font-medium">{mainTitlePart1}</div>
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mt-1 sm:mt-2">
          <span className="font-medium text-white">{mainTitlePart2Prefix}</span>
          
          {/* Badge Element - High Precision Metallic Squircle */}
          <motion.div 
            className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] bg-gradient-to-b from-[#2a2c32] to-[#151619] border border-white/25 shadow-2xl relative overflow-hidden group"
            whileHover={{ scale: 1.06, rotate: 4 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            style={{
              boxShadow: '0 8px 20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.3)'
            }}
          >
            {/* Top Shine */}
            <div className="absolute top-0 left-0 right-0 h-[45%] bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />

            <Compass 
              className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 transform group-hover:rotate-45 transition-transform duration-500 ease-out" 
              style={{ color: isEmerald ? '#10b981' : '#ffffff' }}
            />
          </motion.div>

          <span className="font-medium text-white">{mainTitlePart2Suffix}</span>
        </div>
      </h1>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm md:text-[15px] text-white/75 font-normal leading-relaxed max-w-lg tracking-[-0.01em]">
        {subtitle}
      </p>
    </div>
  );
};

