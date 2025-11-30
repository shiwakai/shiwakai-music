import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-white/5 bg-black/40 backdrop-blur-lg mt-10">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h3 className="font-orbitron text-2xl font-bold text-white tracking-widest mb-2">
          SHIWAKAI MUSIC
        </h3>
        <p className="text-gray-500 text-sm font-rajdhani tracking-wider">
          THE VOICE OF EMOTION
        </p>

        <div className="mt-8 text-gray-600 text-xs font-light">
          <p>© {new Date().getFullYear()} Shiwakai. All Rights Reserved.</p>
          <p className="mt-1 opacity-50">Designed for the Future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;