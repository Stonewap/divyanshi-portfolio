import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Cloud, Brain, Code2, Users, Briefcase, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Cloud',
    'AI',
    'Development',
    'Workshops & Participation',
    'Professional Skills'
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Cloud':
        return Cloud;
      case 'AI':
        return Brain;
      case 'Development':
        return Code2;
      case 'Workshops & Participation':
        return Users;
      case 'Professional Skills':
        return Briefcase;
      default:
        return Award;
    }
  };

  const filteredCerts = activeCategory === 'All'
    ? certificationsData
    : certificationsData.filter(c => c.category === activeCategory);

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-200/80 text-violet-700 text-xs font-mono font-bold uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Credentials & Badges</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Certifications & Achievements
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base max-w-xl font-medium"
          >
            A verified record of technical skill badges, workshop completions, industry assessments, and hackathon participation.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCertFilter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => {
              const Icon = getCategoryIcon(cert.category);

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="group relative rounded-3xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col justify-between"
                  data-cursor="CERT"
                >
                  {/* Top Badge & Category */}
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-2xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                        {cert.category}
                      </span>
                    </div>

                    {/* Official Credential / Participation Name */}
                    <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-violet-700 transition-colors">
                      {cert.name}
                    </h3>

                    {/* Badge / Achievement Type */}
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{cert.type}</span>
                    </div>

                    {/* Issuer if provided */}
                    {cert.issuer && (
                      <div className="mt-1 text-[11px] font-mono text-slate-400">
                        Issuer: {cert.issuer}
                      </div>
                    )}
                  </div>

                  {/* Configurable Credential Details or Verified Badge */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-400 italic">
                        Verified Record
                      </span>
                    )}

                    <span className="text-[10px] font-mono text-slate-300">
                      #{cert.id.replace('cert-', '0')}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Section Notice */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-slate-400">
            * All 14 credentials and workshop completions reflect verified user achievements. Verification links open when configured.
          </p>
        </div>

      </div>
    </section>
  );
}
