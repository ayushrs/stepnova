"use client";

import { Project } from '@/app/lib/utils';
import { X, MapPin, Calendar, Square } from 'lucide-react';
import Link from 'next/link';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div 
        className="modal bg-white rounded-3xl max-w-4xl w-full overflow-hidden relative" 
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-5 right-5 z-10 bg-white/90 rounded-full p-2 text-[#0A192F] hover:bg-white"
        >
          <X size={20} />
        </button>

        <div className="relative h-80">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
          <div className="absolute bottom-0 p-8 text-white">
            <div className="uppercase tracking-[3px] text-xs mb-2 text-[#C5A46E] font-medium">{project.category} • {project.location}</div>
            <h3 className="text-white text-4xl font-semibold tracking-[-1px]">{project.title}</h3>
          </div>
        </div>

        <div className="p-8 md:p-10 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3">
            <p className="text-lg leading-relaxed text-[#334155]">{project.longDescription}</p>
            
            <div className="mt-8">
              <div className="uppercase tracking-widest text-xs font-semibold text-[#C5A46E] mb-3">HIGHLIGHTS</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-[#334155]">
                    <span className="inline-block mt-1.5 w-1 h-1 bg-[#C5A46E] rounded-full" /> {h}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-7 text-sm">
            <div>
              <div className="flex items-center gap-3 text-[#C5A46E] mb-1.5"><Square size={17} /> BUILT-UP AREA</div>
              <div className="font-medium text-xl tracking-tight text-[#0A192F]">{project.area}</div>
            </div>
            <div>
              <div className="flex items-center gap-3 text-[#C5A46E] mb-1.5"><Calendar size={17} /> COMPLETION</div>
              <div className="font-medium text-xl tracking-tight text-[#0A192F]">{project.completion}</div>
            </div>
            <div>
              <div className="flex items-center gap-3 text-[#C5A46E] mb-1.5"><MapPin size={17} /> LOCATION</div>
              <div className="font-medium text-[#0A192F]">{project.address}</div>
            </div>

            <div className="pt-4">
              <Link 
                href={`/projects/${project.slug}`} 
                className="btn-primary inline-flex px-8 py-3 rounded-full font-semibold text-sm"
                onClick={onClose}
              >
                View Full Project Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
