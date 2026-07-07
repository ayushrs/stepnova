"use client";

import Link from 'next/link';
import { Project } from '@/app/lib/utils';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onQuickView?: (project: Project) => void;
}

export default function ProjectCard({ project, onQuickView }: ProjectCardProps) {
  return (
    <div className="project-card group bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] flex flex-col h-full">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className="px-4 py-1 text-xs font-semibold tracking-widest bg-white/95 text-[#0A192F] rounded-full">
            {project.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="text-xs px-3 py-1 rounded-full bg-[#0A192F]/90 text-white font-medium tracking-wide">
            {project.status}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-semibold text-xl text-[#0A192F] tracking-[-0.3px] leading-tight">{project.title}</h3>
        </div>
        <div className="text-[#C5A46E] text-sm font-medium mb-3">{project.location}</div>
        
        <p className="text-[#475569] text-[15px] leading-relaxed line-clamp-3 mb-5 flex-1">
          {project.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <div className="text-xs text-[#64748B]">
            {project.area} • {project.completion}
          </div>
          
          <div className="flex gap-2">
            {onQuickView && (
              <button 
                onClick={() => onQuickView(project)}
                className="text-sm font-medium text-[#0A192F] hover:text-[#C5A46E] flex items-center gap-1 transition-colors"
              >
                Quick View
              </button>
            )}
            <Link 
              href={`/projects/${project.slug}`}
              className="text-sm font-semibold text-[#0A192F] flex items-center gap-1 hover:text-[#C5A46E] transition-colors group-hover:gap-1.5"
            >
              Details <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
