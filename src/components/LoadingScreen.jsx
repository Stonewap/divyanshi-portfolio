import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    // Smooth progress simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onFinish();
          }, 450);
          return 100;
        }
        // Slightly random increments for organic feel
        const step = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + step, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onFinish]);

  const handleSkip = () => {
    setIsSkipped(true);
    onFinish();
  };

  return (
    <AnimatePresence>
      {!isSkipped && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8FAFC] text-[#111827] select-none overflow-hidden"
        >
          {/* Subtle ambient gradient orbs */}
          <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-violet-400/15 rounded-full blur-3xl pointer-events-none" />

          {/* Skip Intro Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={handleSkip}
            className="absolute top-8 right-8 z-20 flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider text-slate-500 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200/80 rounded-full shadow-sm backdrop-blur-md transition-all duration-200 hover:shadow"
            aria-label="Skip Intro"
          >
            <span>Skip Intro</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>

          {/* Central Logo & Loading Animation */}
          <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
            {/* Glowing Logo Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-8"
            >
              <div className="absolute -inset-3 bg-gradient-to-r from-blue-600/20 via-violet-600/20 to-blue-600/20 rounded-3xl blur-xl animate-pulse" />
              <div className="relative w-24 h-24 rounded-2xl bg-white border border-slate-200/90 shadow-xl flex items-center justify-center">
                <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-tr from-[#1E3A8A] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                  DC
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-600 border-2 border-white"></span>
                </span>
              </div>
            </motion.div>

            {/* Title & Role */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-1.5 mb-8"
            >
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                Divyanshi Chouhan
              </h1>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3 h-3 text-violet-500" />
                <span>Interactive Developer Portfolio</span>
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-64 space-y-2">
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden p-0.5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between items-center text-[11px] font-mono font-medium text-slate-400">
                <span>INITIALIZING</span>
                <span className="text-blue-600 font-semibold">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
