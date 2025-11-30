import React from 'react';
import { motion } from 'framer-motion';
import { Play, BarChart2 } from 'lucide-react';
import { SONGS } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: 10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 12
    }
  }
};

const SongList: React.FC = () => {
  return (
    <section id="releases" className="relative py-24 px-4 w-full perspective-1000">
      
      {/* Container limited width for readability, but flexible */}
      <div className="max-w-md sm:max-w-2xl lg:max-w-5xl mx-auto">

        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-orbitron font-black text-white mb-4 tracking-widest uppercase">
            <span className="relative inline-block">
              <span className="absolute -inset-1 blur-lg bg-fuchsia-500/40" />
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-white to-cyan-300">
                Discography
              </span>
            </span>
          </h2>
          <div className="flex justify-center gap-2 items-center opacity-50">
            <div className="h-[1px] w-12 bg-white/50" />
            <div className="w-2 h-2 rotate-45 bg-cyan-400" />
            <div className="h-[1px] w-12 bg-white/50" />
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10"
        >
          {SONGS.map((song, index) => (
            <motion.div
              key={song.id}
              variants={cardVariants}
              className="group relative w-full"
            >
              {/* Card Hover Effect Wrapper */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative z-10 h-full"
              >
                {/* Neon Glow Backdrop */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-fuchsia-500 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
                
                {/* Main Card */}
                <div className="relative overflow-hidden bg-[#0a0a12]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-0 shadow-2xl h-full flex flex-col justify-center">
                  
                  {/* Background Art/Texture */}
                  <div className="absolute right-0 top-0 w-2/3 h-full bg-gradient-to-l from-slate-800/50 to-transparent opacity-30 skew-x-12" />
                  <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-fuchsia-600/20 rounded-full blur-[50px]" />
                  
                  <div className="relative flex items-center p-5 md:p-6 gap-4 md:gap-6">
                    
                    {/* Visualizer / Number */}
                    <div className="relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-black/40 rounded-xl border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-cyan-500/50 transition-colors">
                      <span className="font-orbitron font-bold text-2xl text-white/20 group-hover:text-cyan-400/20 z-10 transition-colors">
                        0{index + 1}
                      </span>
                      
                      {/* Fake Audio Bar Animation */}
                      <div className="absolute bottom-0 left-0 right-0 flex justify-center items-end gap-[2px] h-full pb-2 opacity-30 group-hover:opacity-100 transition-opacity">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i}
                            className="w-1.5 bg-cyan-400"
                            style={{ 
                              height: '20%',
                              animation: `bounce ${0.6 + i * 0.1}s infinite ease-in-out alternate` 
                            }} 
                          />
                        ))}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-grow min-w-0">
                      <h3 className="font-orbitron text-lg sm:text-xl md:text-2xl font-bold text-white truncate group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all">
                        {song.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 text-xs md:text-sm font-rajdhani font-medium text-gray-400 uppercase tracking-wider">
                         <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Single</span>
                         <span className="flex items-center gap-1 text-fuchsia-400"><BarChart2 size={12} /> Lo-Fi Pop</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.a
                      href={song.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-400 transition-all duration-300 shadow-[0_0_0_0_rgba(6,182,212,0)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play size={20} className="ml-1 text-white" fill="currentColor" />
                    </motion.a>
                  </div>

                  {/* Progress Bar Decoration */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
                     <div className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 w-0 group-hover:w-full transition-all duration-[1.5s] ease-out" />
                  </div>
                </div>

              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        
        <style>{`
          @keyframes bounce {
            0% { height: 10%; }
            100% { height: 70%; }
          }
        `}</style>
      </div>
    </section>
  );
};

export default SongList;
