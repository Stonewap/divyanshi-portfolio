import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Sparkles, FolderGit2, Mail, FileText, ExternalLink, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import ThreeCanvas from './ThreeCanvas';

export default function Hero() {
  const [cyclingIndex, setCyclingIndex] = useState(0);

  // Cycling headline effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCyclingIndex((prev) => (prev + 1) % personalInfo.hero.cyclingWords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Character animation variants
  const greetingLetters = Array.from(personalInfo.hero.greeting);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden bg-dot-grid"
    >
      {/* Soft Animated Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-300/25 via-indigo-200/20 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/3 w-[450px] h-[450px] bg-gradient-to-bl from-violet-300/20 via-purple-200/15 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse-subtle" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography, Dynamic Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Floating Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-slate-200/90 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-700 tracking-wide">
                {personalInfo.statusBadge}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-mono font-medium border border-blue-100">
                Indore, MP
              </span>
            </motion.div>

            {/* Main Greeting Character Reveal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-wrap items-baseline gap-x-1 font-mono text-xs sm:text-sm font-bold tracking-widest text-blue-600 uppercase"
            >
              {greetingLetters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.05 + index * 0.015, duration: 0.4 }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.div>

            {/* Grand Hero Headline */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 25, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
              >
                {personalInfo.hero.headlineStatic}
              </motion.h1>

              {/* Cycling Animated Text */}
              <div className="h-16 sm:h-20 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cyclingIndex}
                    initial={{ y: 35, opacity: 0, filter: 'blur(8px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -35, opacity: 0, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent"
                  >
                    {personalInfo.hero.cyclingWords[cyclingIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Supporting Bio Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal"
            >
              {personalInfo.hero.supportingText}
            </motion.p>

            {/* Quick Skills Pill Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">Focus:</span>
              {["React.js", "Python", "SQL", "DSA", "Tailwind CSS"].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white border border-slate-200/90 text-slate-700 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-4 w-full sm:w-auto"
            >
              {/* Primary: Explore My Work */}
              <motion.a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-2xl shadow-lg shadow-blue-500/25 transition-all duration-200"
                data-cursor="EXPLORE"
              >
                <FolderGit2 className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>{personalInfo.hero.ctaPrimary}</span>
              </motion.a>

              {/* Secondary: Let's Connect */}
              <motion.a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-2xl shadow-sm transition-all duration-200"
                data-cursor="CONNECT"
              >
                <Mail className="w-4 h-4 text-violet-600" />
                <span>{personalInfo.hero.ctaSecondary}</span>
              </motion.a>

              {/* Download Resume */}
              <motion.a
                href={personalInfo.socialLinks.resume}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-600 hover:text-blue-600 bg-slate-50 hover:bg-white border border-slate-200/80 rounded-2xl shadow-sm transition-all duration-200"
                data-cursor="RESUME"
              >
                <FileText className="w-4 h-4 text-blue-600" />
                <span>{personalInfo.hero.ctaResume}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </motion.a>
            </motion.div>

          </div>

          {/* Right Column: 3D Interactive WebGL Abstract Element */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Decorative backdrop ring */}
            <div className="absolute inset-0 max-w-sm max-h-sm m-auto rounded-full bg-gradient-to-tr from-blue-500/10 via-violet-500/10 to-transparent blur-2xl pointer-events-none" />
            
            {/* Interactive 3D Canvas Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-[400px] sm:h-[480px] rounded-3xl bg-white/40 border border-slate-200/80 shadow-xl shadow-slate-200/40 backdrop-blur-md p-2 overflow-hidden flex flex-col justify-between"
            >
              {/* Top Mini HUD */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200/60 text-[11px] font-mono text-slate-500 z-10">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  WebGL Engine
                </span>
                <span className="text-slate-400">Interactive Canvas</span>
              </div>

              {/* 3D WebGL Canvas */}
              <div className="flex-1 w-full relative">
                <ThreeCanvas />
              </div>

              {/* Bottom Mini Control Pill */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-slate-200/60 text-[11px] font-mono text-slate-500 z-10 bg-white/50 backdrop-blur-sm">
                <span>Drag to Rotate</span>
                <span className="text-blue-600 font-semibold">DC.Core 3D</span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 flex flex-col items-center justify-center gap-2"
        >
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="flex flex-col items-center gap-2 text-xs font-mono font-medium text-slate-400 hover:text-blue-600 transition-colors group"
            aria-label="Scroll to About section"
          >
            <span>DISCOVER MORE</span>
            <div className="w-6 h-10 rounded-full border-2 border-slate-300 group-hover:border-blue-500 flex items-start justify-center p-1 transition-colors">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-blue-600"
              />
            </div>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
