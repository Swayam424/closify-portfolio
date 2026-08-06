import React from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { ColorTheme } from '../types';

interface CardOneProps {
  percentage?: number;
  placeholderText?: string;
  title: string;
  description: string;
  theme: ColorTheme;
}

export const CardOneGauge: React.FC<CardOneProps> = ({
  percentage = 96,
  placeholderText = "Ask me anything...",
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
      <div className="relative w-full h-60 flex flex-col items-center justify-center my-1">
        {/* Gauge Center Frame */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Radial Outer Ring Gradient */}
          <div 
            className="absolute inset-2 rounded-full opacity-30 blur-sm pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${isEmerald ? '#10b981' : '#ffffff'} 0%, transparent 70%)`
            }}
          />

          {/* SVG Circumference with Ticks */}
          <svg className="w-full h-full transform -rotate-90 select-none" viewBox="0 0 100 100">
            {/* Background Track Circle */}
            <circle
              cx="50"
              cy="50"
              r="41"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="4"
            />

            {/* Micro Ticks around dial */}
            {Array.from({ length: 32 }).map((_, i) => {
              const angle = (i * 360) / 32;
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + 36 * Math.cos(rad);
              const y1 = 50 + 36 * Math.sin(rad);
              const x2 = 50 + 41 * Math.cos(rad);
              const y2 = 50 + 41 * Math.sin(rad);
              const isActive = i <= 28;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? (isEmerald ? '#10b981' : '#ffffff') : 'rgba(255,255,255,0.15)'}
                  strokeWidth="1.2"
                  opacity={isActive ? 0.75 : 0.2}
                />
              );
            })}

            {/* Glowing Active Arc */}
            <motion.circle
              cx="50"
              cy="50"
              r="41"
              fill="none"
              stroke={accentColor}
              strokeWidth="4.5"
              strokeDasharray="257.6"
              strokeDashoffset={257.6 * (1 - percentage / 100)}
              strokeLinecap="round"
              initial={{ strokeDashoffset: 257.6 }}
              animate={{ strokeDashoffset: 257.6 * (1 - percentage / 100) }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                filter: isEmerald 
                  ? 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.9))' 
                  : 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.7))'
              }}
            />
          </svg>

          {/* Center 3D Volumetric Sphere */}
          <div className="absolute w-28 h-28 rounded-full bg-gradient-to-b from-white/15 to-white/0 border border-white/25 backdrop-blur-xl flex items-center justify-center shadow-2xl">
            <div 
              className="w-20 h-20 rounded-full flex flex-col items-center justify-center transition-all duration-500 relative overflow-hidden"
              style={{
                background: isEmerald 
                  ? 'radial-gradient(circle at 35% 25%, #34d399 0%, #10b981 40%, #047857 100%)' 
                  : 'radial-gradient(circle at 35% 25%, #ffffff 0%, #e4e4e7 50%, #9ca3af 100%)',
                boxShadow: isEmerald 
                  ? '0 0 30px rgba(16, 185, 129, 0.7), inset 0 2px 4px rgba(255, 255, 255, 0.6), inset 0 -4px 6px rgba(0, 0, 0, 0.4)' 
                  : '0 0 25px rgba(255, 255, 255, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.9), inset 0 -4px 6px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Highlight sheen top left */}
              <div className="absolute top-1 left-2 w-8 h-4 rounded-full bg-white/40 blur-[1px] transform -rotate-30 pointer-events-none" />

              <span className="text-2xl font-bold tracking-tight text-black relative z-10 font-['DM_Sans']">
                {percentage}%
              </span>
            </div>

            {/* Gauge Needle pointing right top */}
            <div 
              className="absolute w-[2px] h-12 bg-white origin-bottom rounded-full shadow-lg"
              style={{
                top: '10%',
                left: '49%',
                transform: 'rotate(52deg)',
                boxShadow: '0 0 8px rgba(255, 255, 255, 1)'
              }}
            />
          </div>

          {/* Floating Pill Input Bar */}
          <motion.div 
            className="designer-pill absolute -bottom-1.5 w-54 px-3.5 py-1.5 rounded-full flex items-center justify-between gap-2 shadow-2xl z-20 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="text-[11px] text-white/85 font-normal truncate pl-1">
              {placeholderText}
            </span>
            <div 
              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 shadow-md transition-transform group-hover:scale-105"
              style={{
                backgroundColor: isEmerald ? '#10b981' : '#ffffff',
                color: '#000000'
              }}
            >
              <Send className="w-2.5 h-2.5 translate-x-[0.5px]" />
            </div>
          </motion.div>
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

