import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 15;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05080f] px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15)_0%,transparent_70%)] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative flex flex-col items-center space-y-6 max-w-xs text-center"
      >
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)] p-1 bg-slate-900">
          <img
            src="/assets/logo.png"
            alt="Solo Leveling System"
            className="w-full h-full object-cover rounded-xl"
          />
          <div className="absolute inset-0 bg-cyan-400/10 animate-pulse pointer-events-none" />
        </div>

        <div className="space-y-1">
          <h1 className="font-orbitron font-black text-xl text-cyan-300 tracking-wider neon-glow-cyan">
            SOLO LEVELING
          </h1>
          <p className="font-orbitron text-xs text-slate-400 tracking-widest uppercase">
            Fitness System
          </p>
        </div>

        <div className="w-full space-y-2 pt-4">
          <div className="flex justify-between text-xs font-orbitron text-cyan-400">
            <span>[ SYSTEM INITIALIZING ]</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-cyan-500/40 box-glow-cyan">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="text-[11px] text-slate-500 font-orbitron tracking-wide pt-2">
          "Wake up. Your daily quests await."
        </p>
      </motion.div>
    </motion.div>
  );
};
