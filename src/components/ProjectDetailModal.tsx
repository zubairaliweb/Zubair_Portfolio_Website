import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Play, Layers, Target, Activity } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onLaunchDemo?: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onLaunchDemo
}) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000000]/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#EFEDE6] dark:bg-[#111111] text-[#000000] dark:text-[#EFEDE6] border-2 border-[#000000] dark:border-[#333333] rounded-xl p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4),8px_8px_0px_0px_#000000] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),8px_8px_0px_0px_#CD0000] max-h-[92vh] overflow-y-auto transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-[#000000] dark:border-[#262626] pb-5 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#CD0000] animate-pulse"></span>
              <span className="text-xs font-mono font-black text-[#CD0000] uppercase tracking-wider">
                TECHNICAL CASE STUDY // {project.category.toUpperCase()}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mt-1 uppercase">
              {project.summary}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 border border-[#000000] dark:border-[#333333] rounded bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-colors cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Preview Image & Metrics Ribbon */}
        <div className="relative mb-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border-2 border-[#000000] dark:border-[#262626] bg-[#000000]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {project.metrics && (
            <div className="mt-2 p-2.5 bg-[#FFFFFF] dark:bg-[#181818] border border-[#000000] dark:border-[#262626] rounded flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-[#000000] dark:text-[#EFEDE6] uppercase flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#CD0000]" />
                Key Benchmark:
              </span>
              <span className="font-black text-[#CD0000]">{project.metrics}</span>
            </div>
          )}
        </div>

        {/* Deep Case Study Sections */}
        <div className="space-y-6">
          {/* Challenge and Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#FFFFFF] dark:bg-[#161616] border border-[#000000] dark:border-[#262626] rounded-lg">
              <h4 className="text-xs font-mono font-black uppercase text-[#CD0000] tracking-wider mb-2 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>The Challenge / Problem</span>
              </h4>
              <p className="text-xs text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
                {project.challenge || 'Addressing manual friction, latency issues, and fragmented workflows by engineering a modern, responsive, and data-backed digital architecture.'}
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] dark:bg-[#161616] border border-[#000000] dark:border-[#262626] rounded-lg">
              <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>Engineered Solution</span>
              </h4>
              <p className="text-xs text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
                {project.solution || project.description}
              </p>
            </div>
          </div>

          {/* Architecture Summary */}
          {project.architecture && (
            <div className="p-4 bg-[#FFFFFF] dark:bg-[#161616] border border-[#000000] dark:border-[#262626] rounded-lg">
              <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-2">
                System Architecture &amp; Data Pipeline
              </h4>
              <p className="text-xs font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80 leading-relaxed">
                {project.architecture}
              </p>
            </div>
          )}

          {/* Key Engineering Features */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-3">
              Engineered Capabilities &amp; Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-2.5 p-3 bg-[#FFFFFF] dark:bg-[#181818] border border-[#000000]/20 dark:border-[#2A2A2A] rounded"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#CD0000] shrink-0 mt-0.5" />
                  <span className="text-xs font-mono text-[#000000] dark:text-[#EFEDE6] font-bold">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] text-xs font-mono font-bold uppercase tracking-wider rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="mt-8 pt-5 border-t-2 border-[#000000] dark:border-[#262626] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {onLaunchDemo && (
              <button
                onClick={() => {
                  onClose();
                  onLaunchDemo(project);
                }}
                className="px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors flex items-center gap-2 rounded shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#EFEDE6] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Launch Interactive Live Demo</span>
              </button>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#FFFFFF] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] hover:text-[#EFEDE6] dark:hover:text-[#000000] transition-colors flex items-center gap-2 rounded"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#000000]/70 dark:text-[#EFEDE6]/70 hover:text-[#000000] dark:hover:text-[#EFEDE6] cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
