import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import SongList from './components/SongList';
import Footer from './components/Socials';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-white selection:bg-fuchsia-500/30 selection:text-fuchsia-200 overflow-x-hidden font-rajdhani">
      <ParticleBackground />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <SongList />
        <Footer />
      </main>

      {/* Global Grain/Noise Overlay for Lo-Fi feel */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-50 mix-blend-overlay" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
           }} 
      />
    </div>
  );
};

export default App;