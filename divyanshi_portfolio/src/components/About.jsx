import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Terminal, Database, Cpu, Layers, User, MapPin, GraduationCap, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const iconMap = {
    "Computer Science Engineering": GraduationCap,
    "Frontend Development": Layers,
    "Python & SQL": Database,
    "Data Structures and Algorithms": Cpu,
    "Practical Project Development": Code2
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white/60">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-mono font-bold uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            {personalInfo.about.sectionHeading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base font-medium"
          >
            {personalInfo.about.subheading}
          </motion.p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Profile Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md group">
              {/* Outer decorative gradient border glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
              
              {/* Main Card */}
              <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-xl overflow-hidden p-6 sm:p-8 flex flex-col items-center text-center">
                
                {/* Tasteful Graphic Developer Avatar Placeholder */}
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-gradient-to-tr from-slate-100 via-blue-50 to-indigo-50 border border-slate-200 flex flex-col items-center justify-center shadow-inner overflow-hidden mb-6">
                  {/* Subtle Grid Overlay */}
                  <div className="absolute inset-0 bg-fine-grid opacity-30" />
                  
                  {/* Glowing Initials Badge */}
                  <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
                    <span className="text-3xl font-extrabold tracking-tight">DC</span>
                  </div>

                  {/* Corner Tech Badges */}
                  <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-400 bg-white/80 px-2 py-0.5 rounded border border-slate-200/60">
                    DEV_ID
                  </div>
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] font-mono text-blue-600 bg-white/80 px-2 py-0.5 rounded border border-slate-200/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    ACTIVE
                  </div>
                </div>

                {/* Profile Details */}
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  {personalInfo.fullName}
                </h3>
                <p className="text-xs font-mono font-semibold text-blue-600 mt-1">
                  {personalInfo.role}
                </p>

                {/* Academic Institution Pill */}
                <div className="mt-4 w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-left space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{personalInfo.college}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 pt-1 border-t border-slate-200/60">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {personalInfo.location}
                    </span>
                    <span className="font-mono text-blue-600 font-semibold">
                      Grad: {personalInfo.expectedGraduation}
                    </span>
                  </div>
                </div>

                <div className="mt-4 text-[11px] text-slate-400 italic">
                  * Profile avatar placeholder — authentic developer credentials.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Interactive Highlight Cards */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Introduction Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-600 to-violet-600" />
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                {personalInfo.about.introText}
              </p>
            </motion.div>

            {/* Interactive Highlight Cards */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400">
                Core Domains of Focus
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {personalInfo.about.highlights.map((item, index) => {
                  const IconComponent = iconMap[item.title] || Code2;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      whileHover={{ y: -3, scale: 1.01 }}
                      className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-300/80 transition-all duration-200 flex flex-col justify-between"
                      data-cursor="EXP"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60">
                          {item.tag}
                        </span>
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-slate-900 mb-1">
                          {item.title}
                        </h5>
                        <p className="text-xs text-slate-500 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
