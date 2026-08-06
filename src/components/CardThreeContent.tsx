import React from 'react';
import { Sliders, CheckSquare, Layers, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ColorTheme } from '../types';

interface CardThreeProps {
  priorityCount?: string;
  title: string;
  description: string;
  theme: ColorTheme;
}

export const CardThreeContent: React.FC<CardThreeProps> = ({
  priorityCount = "04",
  title,
  description,
  theme,
}) => {
  const isEmerald = theme === 'emerald';
  const accentColor = isEmerald ? '#10b981' : '#ffffff';
  const secondaryAccent = isEmerald ? '#34d399' : '#e4e4e7';

  return (
    <div className="designer-card relative flex flex-col justify-between h-full rounded-[26px] p-6 sm:p-7 overflow-hidden group">
      {/* Background ambient lighting glow */}
      <div 
        className="absolute -top-10 right-0 w-72 h-72 rounded-full blur-[70px] pointer-events-none opacity-40 transition-opacity duration-700 group-hover:opacity-70"
        style={{
          background: isEmerald 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)'
        }}
      />

      {/* Graphic Visualization Area */}
      <div className="relative w-full h-60 flex flex-col items-center justify-between my-1">
        {/* Circuit Board / Node Connections Network */}
        <div className="relative w-full h-34 flex items-center justify-center">
          {/* SVG Circuit trace lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
            {/* Smooth vector traces */}
            <path
              d="M 40,25 L 120,25 L 155,60 L 210,60"
              fill="none"
              stroke={isEmerald ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.22)'}
              strokeWidth="1.5"
            />
            <path
              d="M 60,85 L 110,85 L 135,45 L 195,45"
              fill="none"
              stroke={isEmerald ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.22)'}
              strokeWidth="1.5"
              strokeDasharray="5 3"
            />
            <path
              d="M 195,20 L 195,90"
              fill="none"
              stroke={isEmerald ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 255, 255, 0.18)'}
              strokeWidth="1.5"
            />

            {/* Glowing Trace Points */}
            <circle cx="120" cy="25" r="3" fill={accentColor} />
            <circle cx="155" cy="60" r="3" fill={accentColor} />
            <circle cx="135" cy="45" r="3" fill={accentColor} />
          </svg>

          {/* Node Chip 1 (Top Left) */}
          <motion.div 
            className="absolute top-1 left-4 w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.08 }}
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.6)' }}
          >
            <Layers className="w-4 h-4 text-white/90" />
          </motion.div>

          {/* Node Chip 2 (Top Right) */}
          <motion.div 
            className="absolute top-3 right-6 w-8 h-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.08 }}
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.6)' }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }} />
          </motion.div>

          {/* Node Chip 3 (Bottom Right) */}
          <motion.div 
            className="absolute bottom-2 right-4 w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.08 }}
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.6)' }}
          >
            <CheckSquare className="w-4 h-4 text-white/90" />
          </motion.div>
        </div>

        {/* Tasks Priorities Control Widget */}
        <div className="w-full bg-black/20 border border-white/18 rounded-2xl p-3 shadow-2xl backdrop-blur-xl mb-1">
          {/* Header row */}
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[12px] font-medium text-white/90 tracking-tight flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-white/70" />
              Tasks Priorities
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/10 text-white/90 border border-white/15">
              {priorityCount}
            </span>
          </div>

          {/* Progress Bar Container */}
          <div className="relative w-full h-3.5 bg-white/5 rounded-full p-0.5 border border-white/12 flex items-center gap-1 overflow-hidden">
            {/* Primary Filled Segment */}
            <motion.div 
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: '60%',
                backgroundColor: accentColor,
                boxShadow: isEmerald 
                  ? '0 0 12px rgba(16, 185, 129, 0.7)' 
                  : '0 0 10px rgba(255, 255, 255, 0.6)'
              }}
              initial={{ width: '0%' }}
              animate={{ width: '60%' }}
            />

            {/* Secondary Segment */}
            <motion.div 
              className="h-full rounded-full transition-all duration-700 opacity-80"
              style={{
                width: '28%',
                backgroundColor: secondaryAccent
              }}
              initial={{ width: '0%' }}
              animate={{ width: '28%' }}
            />

            {/* End Segment Bar */}
            <div className="h-full w-2 rounded-sm bg-white/25 ml-auto" />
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

