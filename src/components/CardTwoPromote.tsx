import React from 'react';
import { TrendingUp, Moon, Shield, Disc } from 'lucide-react';
import { motion } from 'framer-motion';
import { ColorTheme } from '../types';

interface CardTwoProps {
  title: string;
  description: string;
  theme: ColorTheme;
}

export const CardTwoPromote: React.FC<CardTwoProps> = ({
  title,
  description,
  theme,
}) => {
  const isEmerald = theme === 'emerald';
  const accentColor = isEmerald ? '#10b981' : '#ffffff';

  return (
    <div className="designer-card relative flex flex-col justify-between h-full rounded-[26px] p-6 sm:p-7 overflow-hidden group">
      {/* Background ambient lighting glow */}
      <div 
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-[70px] pointer-events-none opacity-40 transition-opacity duration-700 group-hover:opacity-70"
        style={{
          background: isEmerald 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)'
        }}
      />

      {/* Graphic Visualization Area */}
      <div className="relative w-full h-60 flex flex-col items-center justify-between my-1">
        {/* Floating Top Trending Up Icon Badge */}
        <motion.div 
          className="z-10 w-11 h-11 rounded-[14px] bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl mt-1"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            boxShadow: '0 8px 20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.25)'
          }}
        >
          <TrendingUp className="w-5 h-5" style={{ color: accentColor }} />
        </motion.div>

        {/* Glowing Pyramid Light Beam Projection */}
        <div className="relative w-52 h-20 flex justify-center overflow-hidden my-0">
          {/* Light Rays Trajectory Polygon */}
          <div 
            className="w-full h-full opacity-70"
            style={{
              clipPath: 'polygon(38% 0%, 62% 0%, 98% 100%, 2% 100%)',
              background: isEmerald 
                ? 'linear-gradient(180deg, rgba(16, 185, 129, 0.45) 0%, rgba(16, 185, 129, 0.05) 100%)' 
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.02) 100%)'
            }}
          />
          
          {/* Subtle Grid Rays */}
          <div className="absolute inset-0 flex justify-around opacity-25 pointer-events-none">
            <div className="w-[1px] h-full bg-white/40 rotate-[15deg] origin-top" />
            <div className="w-[1px] h-full bg-white/40" />
            <div className="w-[1px] h-full bg-white/40 -rotate-[15deg] origin-top" />
          </div>
        </div>

        {/* Envelope Dock Platform holding 4 badge icons */}
        <div className="relative w-full max-w-[245px] bg-black/20 border border-white/18 rounded-2xl p-2.5 shadow-2xl backdrop-blur-xl mb-1">
          {/* Top Notch Lip */}
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/20 rounded-full" />

          {/* 4 Badges Row */}
          <div className="grid grid-cols-4 gap-2">
            {/* Badge 1 */}
            <div className="flex items-center justify-center h-9 bg-white/10 border border-white/12 rounded-xl hover:border-white/35 transition-colors cursor-pointer group/badge">
              <Shield className="w-4 h-4 text-white/90 group-hover/badge:scale-110 transition-transform" />
            </div>

            {/* Badge 2 */}
            <div className="flex items-center justify-center h-9 bg-white/10 border border-white/12 rounded-xl hover:border-white/35 transition-colors cursor-pointer group/badge">
              <span className="text-sm font-black text-white/90 leading-none group-hover/badge:scale-110 transition-transform">✱</span>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center justify-center h-9 bg-white/10 border border-white/12 rounded-xl hover:border-white/35 transition-colors cursor-pointer group/badge">
              <Moon className="w-4 h-4 text-white/90 group-hover/badge:scale-110 transition-transform" />
            </div>

            {/* Badge 4 */}
            <div className="flex items-center justify-center h-9 bg-white/10 border border-white/12 rounded-xl hover:border-white/35 transition-colors cursor-pointer group/badge">
              <Disc className="w-4 h-4 text-white/90 group-hover/badge:scale-110 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Typography Description Footer */}
      <div className="pt-4 border-t border-white/10 mt-2">
        <h3 className="text-base sm:text-lg font-semibold text-white tracking-[-0.02em] mb-1.5">
          {title}
        </h3>
        <p className="text-xs sm:text-[13px] text-white/70 font-normal leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

