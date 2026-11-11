import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Sparkles, Building2, Layers } from 'lucide-react';
import { experienceData, educationData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-50/70">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />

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
            <span>Pathways & Milestones</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Experience & Education
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base max-w-xl font-medium"
          >
            Academic foundations in Computer Science & Engineering paired with practical frontend internship experience.
          </motion.p>
        </div>

        {/* Central Vertical Timeline */}
        <div className="max-w-3xl mx-auto relative">
          
          {/* Animated Connecting Timeline Line */}
          <div className="absolute top-6 bottom-6 left-6 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-500 to-violet-600" />

          <div className="space-y-12">
            
            {/* Experience Card: Infotact Technology */}
            {experienceData.map((exp, index) => (
              <div key={exp.id} className="relative flex flex-col sm:flex-row items-start sm:items-center">
                
                {/* Timeline Center Node */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-blue-600 shadow-lg shadow-blue-500/20 flex items-center justify-center text-blue-600 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Content Box */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="ml-16 sm:ml-0 sm:w-[calc(50%-2.5rem)] sm:mr-auto p-6 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {exp.type}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {exp.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 mt-1">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{exp.company}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.period}</span>
                  </div>

                  <div className="mt-4 p-3 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 space-y-1">
                    <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-blue-600" />
                      <span>Work Area: {exp.workArea}</span>
                    </div>
                    <p className="text-slate-500 leading-relaxed font-normal">
                      Focused on frontend creation and responsive interface design.
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}

            {/* Education Card: Sushila Devi Bansal College of Technology */}
            <div id="education" className="scroll-mt-28">
              {educationData.map((edu, index) => (
                <div key={edu.id} className="relative flex flex-col sm:flex-row items-start sm:items-center">
                  
                  {/* Timeline Center Node */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-violet-600 shadow-lg shadow-violet-500/20 flex items-center justify-center text-violet-600 z-10">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Content Box */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="ml-16 sm:ml-auto sm:w-[calc(50%-2.5rem)] p-6 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                        {edu.currentYear}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-600 font-semibold">
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {edu.degree}
                    </h3>

                    <p className="text-xs font-semibold text-slate-700 mt-1">
                      {edu.institution}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1 text-blue-600 font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>

                    <p className="mt-4 text-xs text-slate-600 leading-relaxed font-normal">
                      {edu.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
