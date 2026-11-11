import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Palette, 
  FileCode2, 
  Layers, 
  Terminal, 
  Database, 
  Cpu, 
  Sparkles,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillsData.map(c => c.category)];

  const iconComponents = {
    Code2,
    Palette,
    FileCode2,
    Layers,
    Terminal,
    Database,
    Cpu
  };

  // Flattened or filtered skills list
  const filteredSkills = activeCategory === 'All'
    ? skillsData.flatMap(cat => cat.skills.map(s => ({ ...s, category: cat.category })))
    : skillsData.find(cat => cat.category === activeCategory)?.skills.map(s => ({ ...s, category: activeCategory })) || [];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#F8FAFC]">
      {/* Background fine grid & subtle glows */}
      <div className="absolute inset-0 bg-fine-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />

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
            <span>Technical Capabilities</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Tech Stack & Skills
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base max-w-xl font-medium"
          >
            Core technologies, programming languages, and problem-solving methodologies developed through hands-on coursework and projects.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm backdrop-blur-md">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = iconComponents[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative rounded-3xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-blue-400/80 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  data-cursor="TECH"
                >
                  {/* Subtle top corner gradient accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 via-violet-500/5 to-transparent rounded-bl-3xl pointer-events-none group-hover:from-blue-500/20 transition-all duration-300" />
                  
                  <div>
                    {/* Header with Icon & Category */}
                    <div className="flex items-start justify-between mb-5">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                          <Icon className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {skill.name}
                    </h3>

                    {/* Skill Description */}
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {skill.description}
                    </p>
                  </div>

                  {/* Bottom Verification Indicator */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Practical Skill
                    </span>
                    <span className="font-mono text-slate-400">Core</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Truthful Tech Stack Transparency Notice */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-slate-400">
            * Displaying authentic, active competencies without fabricated metrics or arbitrary percentage gauges.
          </p>
        </div>

      </div>
    </section>
  );
}
