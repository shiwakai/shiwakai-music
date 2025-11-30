import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { ARTIST_NAME, TAGLINE, SUB_TAGLINE, SOCIALS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center text-center px-4 pt-12 pb-32 overflow-hidden perspective-1000">
      
      {/* Cinematic Lighting FX */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[500px] bg-gradient-to-b from-fuchsia-900/20 via-cyan-900/10 to-transparent blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse delay-1000 pointer-events-none" />

      {/* 1. Header: Ultra-Premium Holographic Title */}
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="z-30 w-full flex flex-col items-center relative mb-8 md:mb-12"
      >
        <div className="relative group cursor-default">
            {/* Glow backing */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-xl opacity-50 animate-pulse" />
            
            {/* Responsive Text Size */}
            <h1 className="relative font-orbitron font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white drop-shadow-[0_0_25px_rgba(6,182,212,0.6)] uppercase select-none transition-all duration-300">
              SHIWAKAI <span className="text-cyan-400 inline-block hover:scale-105 transition-transform duration-300">MUSIC</span>
            </h1>
            
            {/* Sub-text decoration */}
            <div className="absolute -bottom-2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rotate-45 shadow-[0_0_10px_#22d3ee]" />
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <div className="flex-grow flex flex-col justify-center items-center w-full max-w-6xl z-20 px-4">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative mb-6 md:mb-8 group"
        >
          {/* Dynamic Background Blur */}
          <div className="absolute -inset-10 bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-fuchsia-500/20 rounded-full blur-[60px] group-hover:blur-[90px] transition-all duration-1000" />
          
          {/* Main Artist Title Responsive */}
          <h2 className="relative font-orbitron text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 tracking-tighter drop-shadow-2xl z-10 mix-blend-screen text-center">
            {ARTIST_NAME}
          </h2>
          
          {/* Glitch Overlay Effect */}
          <div className="absolute top-0 left-0 w-full h-full text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-stroke-1 text-stroke-white/10 text-transparent tracking-tighter blur-[1px] animate-pulse flex justify-center items-center">
            {ARTIST_NAME}
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, letterSpacing: "1em" }}
           animate={{ opacity: 1, letterSpacing: "0.2em" }}
           transition={{ duration: 1.5, delay: 1 }}
           className="mb-12"
        >
          <p className="text-cyan-400 font-rajdhani font-bold uppercase text-xs sm:text-lg md:text-xl neon-text-glow flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-center px-4">
            <span className="hidden sm:inline-block w-8 h-[2px] bg-cyan-500/50" />
            {TAGLINE}
            <span className="hidden sm:inline-block w-8 h-[2px] bg-cyan-500/50" />
          </p>
        </motion.div>

        {/* Vertical List of Social Buttons (Line by Line) */}
        <motion.div 
          className="flex flex-col gap-4 w-full max-w-md mx-auto relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, staggerChildren: 0.1 }}
        >
          {SOCIALS.map((social) => (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-6 py-4 rounded-xl overflow-hidden bg-transparent border flex items-center justify-between transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              style={{
                borderColor: `${social.color}66`, // 40% opacity hex
              }}
            >
              {/* Dynamic Hover Glow Background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                style={{ backgroundColor: social.color }}
              />
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />

              {/* Glowing Shadow on Hover (Dynamic via Inline Style) */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl"
                style={{
                  boxShadow: `inset 0 0 20px ${social.color}33`
                }}
              />

              <div className="flex items-center gap-4 z-10">
                {/* Icon */}
                <div 
                  className="w-8 h-8 flex items-center justify-center transition-transform group-hover:scale-110 duration-300"
                  style={{ color: social.color }}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-full h-full fill-current drop-shadow-[0_0_8px_currentColor]"
                  >
                    <path d={social.iconPath} />
                  </svg>
                </div>
                
                {/* Text */}
                <span 
                  className="font-orbitron font-bold tracking-wider text-sm sm:text-base uppercase transition-colors"
                  style={{ color: '#e2e8f0' }} // Slate-200 default
                >
                  <span className="group-hover:text-white transition-colors">
                    {social.platform}
                  </span>
                </span>
              </div>

              {/* Arrow */}
              <ArrowRight 
                size={20} 
                className="transition-transform group-hover:translate-x-1"
                style={{ color: social.color }}
              />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Footer Text in Hero */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-16 sm:bottom-20 text-[10px] sm:text-sm font-rajdhani font-light text-gray-400 tracking-[0.2em] uppercase text-center w-full px-4"
      >
        {SUB_TAGLINE}
      </motion.p>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 text-white/30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;