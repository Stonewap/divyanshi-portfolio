import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Sparkles, Database, Radio, Building, Check, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Web Application', 'Software & Database'];

  const filteredProjects = selectedFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedFilter);

  // Custom visual illustration for each project
  const renderProjectVisual = (project) => {
    if (project.id === 'dairy-management') {
      return (
        <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 p-5 overflow-hidden flex flex-col justify-between border border-slate-700/50 shadow-inner group-hover:scale-[1.01] transition-transform duration-500">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-fine-grid opacity-20" />
          
          {/* Top Code Mockup Bar */}
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-700/60 text-xs font-mono text-blue-300">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              <span className="ml-2 text-slate-400">dairy_db.sql</span>
            </div>
            <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1">
              <Database className="w-3.5 h-3.5" /> Python + SQL
            </span>
          </div>

          {/* Code & Query Visual Representation */}
          <div className="relative z-10 font-mono text-xs space-y-1.5 text-slate-300 py-2">
            <div className="text-blue-400">SELECT product_id, name, stock_qty, price</div>
            <div className="text-indigo-300">FROM dairy_inventory</div>
            <div className="text-violet-400">WHERE stock_status = 'active';</div>
            <div className="text-slate-400 pt-2 text-[11px]">// Records: Product batch logs & database operations</div>
          </div>

          {/* Bottom Table Record Preview Mockup */}
          <div className="relative z-10 grid grid-cols-3 gap-2 p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-[10px] font-mono text-slate-300">
            <div className="p-1 rounded bg-slate-900/60">ID: #D-104</div>
            <div className="p-1 rounded bg-slate-900/60">BATCH: B290</div>
            <div className="p-1 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/40">STATUS: OK</div>
          </div>
        </div>
      );
    }

    if (project.id === 'proxispeak') {
      return (
        <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-tr from-slate-900 via-violet-950 to-slate-900 p-5 overflow-hidden flex flex-col justify-between border border-slate-700/50 shadow-inner group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 bg-fine-grid opacity-20" />
          
          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-700/60 text-xs font-mono text-violet-300">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              <span className="ml-2 text-slate-400">ProxiSpeak.jsx</span>
            </div>
            <span className="text-violet-400 font-mono text-[11px] flex items-center gap-1">
              <Radio className="w-3.5 h-3.5" /> Geolocation + Web Audio
            </span>
          </div>

          {/* Radar & Audio Wave Center Graphic */}
          <div className="relative z-10 flex items-center justify-center py-2">
            <div className="relative flex items-center justify-center w-28 h-28">
              <div className="absolute inset-0 rounded-full border border-violet-500/30 animate-ping opacity-60"></div>
              <div className="absolute inset-2 rounded-full border border-violet-400/50"></div>
              <div className="absolute inset-6 rounded-full border border-blue-400/70"></div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/50">
                <Radio className="w-3.5 h-3.5" />
              </div>
            </div>
            {/* Audio Wave Visualizer Simulation */}
            <div className="ml-4 flex items-center gap-1 h-12">
              {[40, 70, 90, 60, 85, 45, 100, 50, 75, 30].map((height, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-violet-500 to-blue-400 rounded-full"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Audio Status */}
          <div className="relative z-10 flex items-center justify-between p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-[10px] font-mono text-slate-300">
            <span className="text-violet-300">ZONE: DETECTED (25m range)</span>
            <span className="text-blue-400">AUDIO PLAYBACK ACTIVE</span>
          </div>
        </div>
      );
    }

    // Lodge Booking Management System
    return (
      <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-tr from-slate-900 via-teal-950 to-slate-900 p-5 overflow-hidden flex flex-col justify-between border border-slate-700/50 shadow-inner group-hover:scale-[1.01] transition-transform duration-500">
        <div className="absolute inset-0 bg-fine-grid opacity-20" />
        
        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-700/60 text-xs font-mono text-teal-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            <span className="ml-2 text-slate-400">lodge_booking.html</span>
          </div>
          <span className="text-teal-400 font-mono text-[11px] flex items-center gap-1">
            <Building className="w-3.5 h-3.5" /> Web Interface
          </span>
        </div>

        {/* Room / Booking Card Mockup */}
        <div className="relative z-10 p-3 rounded-xl bg-slate-800/90 border border-teal-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-200">
            <span>Pine Valley Lodge — Suite #04</span>
            <span className="text-teal-400 text-[11px] font-mono">Available</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span>• 2 Guests</span>
            <span>• Mountain View</span>
            <span>• Verified Listing</span>
          </div>
        </div>

        {/* Bottom Booking Status */}
        <div className="relative z-10 flex items-center justify-between p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-[10px] font-mono text-slate-300">
          <span className="text-teal-300">EXPLORE & MANAGE BOOKINGS</span>
          <span className="text-slate-400">TAILWIND CSS + JS</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-100/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-mono font-bold uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Engineering</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Practical Software Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base max-w-2xl font-medium"
          >
            Handcrafted software applications highlighting database architecture, geolocation audio interactivity, and responsive web management.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm">
            {categories.map((cat) => {
              const isActive = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectFilter"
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-2xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Preview Section */}
                <div className="p-4 sm:p-5">
                  {renderProjectVisual(project)}
                </div>

                {/* Content Section */}
                <div className="px-6 py-2 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Contribution Scope if defined */}
                    {project.contribution && (
                      <div className="mt-3 p-2.5 rounded-xl bg-violet-50/70 border border-violet-100 text-[11px] text-violet-900 font-medium">
                        <span className="font-semibold text-violet-700">Role: </span>
                        {project.contribution}
                      </div>
                    )}

                    {/* Features list */}
                    <div className="mt-4 space-y-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        Key Features
                      </span>
                      {project.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies tags */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions / Buttons */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition-colors"
                      data-cursor="VIEW"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 transition-colors shadow-sm"
                      data-cursor="GITHUB"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Repository</span>
                      <ArrowUpRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Subtle bottom edge padding */}
                <div className="pb-4" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Deep-dive */}
        <ProjectModal
          project={activeModalProject}
          isOpen={!!activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
}
