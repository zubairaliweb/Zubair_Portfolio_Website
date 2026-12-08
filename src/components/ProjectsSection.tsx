import React, { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, Play, Sparkles, CheckCircle2 } from 'lucide-react';
import { Project } from '../types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';
import { InteractiveProjectDemoModal } from './InteractiveProjectDemoModal';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';
import { PROJECTS_DATA } from '../data/projects';

type FilterCategory = 'all' | 'web' | 'react' | 'data' | 'dashboards';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedProjectForSpecs, setSelectedProjectForSpecs] = useState<Project | null>(null);
  const [selectedProjectForDemo, setSelectedProjectForDemo] = useState<Project | null>(null);

  const projects = PROJECTS_DATA;

  const filterTabs: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'react', label: 'React.js' },
    { id: 'data', label: 'Data Analysis' },
    { id: 'dashboards', label: 'Dashboards' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="projects" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Introduction */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            {/* Eyebrow with Animated Cherry Red Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFFFFF] dark:bg-[#121212] border border-[#000000]/30 dark:border-[#2A2A2A] rounded-md mb-4 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD0000]"></span>
              </span>
              <span className="text-xs font-mono font-black tracking-wider text-[#000000] dark:text-[#EFEDE6] uppercase">
                MY PORTFOLIO / SELECTED WORK
              </span>
            </div>

            {/* Main Editorial Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.1]">
              PROJECTS THAT <br />
              <span className="text-[#CD0000]">TURN IDEAS</span> INTO REALITY.
            </h2>

            {/* Supporting Text */}
            <p className="mt-4 text-sm sm:text-base text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed">
              Explore my work in web development and data analysis, including modern web applications, interactive interfaces, data visualizations, and dashboard solutions.
            </p>
          </div>

          {/* Interactive Project Category Filters */}
          <div className="flex flex-wrap gap-2 pt-2 lg:pt-0">
            {filterTabs.map((tab) => {
              const count = tab.id === 'all' 
                ? projects.length 
                : projects.filter(p => p.categories.includes(tab.id)).length;

              const isActive = activeFilter === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-mono font-black uppercase tracking-wider transition-all duration-200 border rounded-md flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#CD0000] text-[#EFEDE6] border-[#000000] dark:border-[#CD0000] shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6] -translate-y-0.5'
                      : 'bg-[#FFFFFF] dark:bg-[#141414] text-[#000000] dark:text-[#EFEDE6] border-[#000000]/30 dark:border-[#2A2A2A] hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#EFEDE6] dark:hover:bg-[#1C1C1C]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                    isActive ? 'bg-[#000000] dark:bg-[#EFEDE6] text-[#EFEDE6] dark:text-[#000000]' : 'bg-[#EFEDE6] dark:bg-[#222222] text-[#000000]/70 dark:text-[#EFEDE6]/70'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Project Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <Card3D
              key={project.id}
              accent="cherry"
              maxTilt={4}
              lift={8}
              className="flex flex-col justify-between bg-[#FFFFFF] dark:bg-[#0E0E0E] border-2 border-[#000000] dark:border-[#262626] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] hover:shadow-[8px_8px_0px_0px_#000000] dark:hover:shadow-[8px_8px_0px_0px_#CD0000] transition-all duration-300"
            >
              <div>
                {/* Image Banner */}
                <div 
                  onClick={() => setSelectedProjectForSpecs(project)}
                  className="relative aspect-[16/9] overflow-hidden border-b-2 border-[#000000] dark:border-[#262626] bg-[#000000] group cursor-pointer"
                  title="Click to view project case study"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient Scrim for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-[#000000]/20 pointer-events-none" />

                  {/* Category Badge & Live Pulse */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#000000] text-[#EFEDE6] font-mono text-[10px] font-black uppercase tracking-wider rounded border border-[#EFEDE6]/30">
                      {project.category === 'web' ? 'WEB APPLICATION' : 'BUSINESS INTELLIGENCE'}
                    </span>
                  </div>

                  {/* Bottom Image Tag: Benchmark Metric */}
                  {project.metrics && (
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-[#EFEDE6] px-2.5 py-1 bg-[#000000]/70 backdrop-blur-sm rounded border border-[#EFEDE6]/20">
                      <span className="font-bold text-[#EFEDE6]/90 uppercase">Metric Impact</span>
                      <span className="font-bold text-[#CD0000]">{project.metrics}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mb-2">
                    <span>PORTFOLIO // CASE 0{idx + 1}</span>
                    <span className="text-[#CD0000] font-bold">PRODUCTION READY</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase group-hover:text-[#CD0000] transition-colors duration-200 leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#000000]/80 dark:text-[#EFEDE6]/80 leading-relaxed font-medium">
                    {project.summary}
                  </p>

                  {/* Technology Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000]/20 dark:border-[#2E2E2E] rounded text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions Row */}
              <div className="p-6 pt-0 border-t border-[#000000]/10 dark:border-[#262626] flex flex-wrap items-center justify-between gap-3 mt-4">
                <button
                  onClick={() => setSelectedProjectForSpecs(project)}
                  className="text-xs font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] dark:hover:text-[#CD0000] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#EFEDE6] dark:bg-[#181818] border border-[#000000] dark:border-[#333333] rounded text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] hover:text-[#EFEDE6] dark:hover:text-[#000000] transition-colors"
                    aria-label={`GitHub Repository for ${project.title}`}
                    title="View Source on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  {/* Live Interactive Demo Button */}
                  <button
                    onClick={() => setSelectedProjectForDemo(project)}
                    className="px-3.5 py-2 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] rounded transition-colors flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Live Demo</span>
                  </button>
                </div>
              </div>
            </Card3D>
          ))}
        </div>

        {/* Bottom Banner with Fast Inquiries & Data Lab Link */}
        <div className="mt-14 p-6 bg-[#FFFFFF] dark:bg-[#0E0E0E] border-2 border-[#000000] dark:border-[#262626] rounded-xl shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#CD0000] flex items-center justify-center text-[#EFEDE6] shrink-0 shadow-[2px_2px_0px_0px_#000000]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                Custom Application or Enterprise Dashboard Needed?
              </div>
              <div className="text-xs text-[#000000]/70 dark:text-[#EFEDE6]/70 font-medium">
                I build full-stack web solutions and end-to-end business intelligence dashboards tailored to your requirements.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#analytics"
              className="px-4 py-2 bg-[#EFEDE6] dark:bg-[#181818] text-[#000000] dark:text-[#EFEDE6] border border-[#000000] dark:border-[#333333] font-mono text-xs font-black uppercase tracking-wider hover:bg-[#000000] dark:hover:bg-[#EFEDE6] hover:text-[#EFEDE6] dark:hover:text-[#000000] rounded transition-colors"
            >
              Interactive Data Lab
            </a>
            <a
              href="#contact"
              className="px-4 py-2 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs font-black uppercase tracking-wider hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] rounded transition-colors shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6]"
            >
              Discuss Your Project
            </a>
          </div>
        </div>

      </div>

      {/* Deep Technical Case Study & Specifications Modal */}
      <ProjectDetailModal
        project={selectedProjectForSpecs}
        onClose={() => setSelectedProjectForSpecs(null)}
        onLaunchDemo={(proj) => {
          setSelectedProjectForSpecs(null);
          setSelectedProjectForDemo(proj);
        }}
      />

      {/* Interactive Live Demo Simulation Modal */}
      <InteractiveProjectDemoModal
        project={selectedProjectForDemo}
        onClose={() => setSelectedProjectForDemo(null)}
        onOpenSpecsModal={() => {
          if (selectedProjectForDemo) {
            setSelectedProjectForSpecs(selectedProjectForDemo);
          }
        }}
      />
    </section>
  );
};
