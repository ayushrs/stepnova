"use client";

import { useState } from 'react';
import { projects, Project } from '../lib/utils';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Link from 'next/link';

const categories = ['All', 'Hotels', 'Education', 'Healthcare'] as const;

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const filteredProjects = projects
    .filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

  return (
    <div className="bg-white min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-y-4">
          <div>
            <div className="uppercase text-xs text-[#C5A46E] tracking-[3px] font-semibold">PORTFOLIO</div>
            <h1 className="section-heading text-6xl tracking-[-2.2px] font-semibold">Our Projects</h1>
          </div>
          <p className="max-w-xs text-[#475569]">From premium hotels and schools to world-class hospitals — projects that define modern Rajasthan.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mt-10 items-start md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Search projects or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input w-full md:w-80 text-sm px-5 py-3 rounded-2xl"
          />
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredProjects.map(project => (
              <ProjectCard 
                key={project.slug} 
                project={project} 
                onQuickView={setModalProject} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-[#64748B]">
            No projects found matching your filters.
          </div>
        )}

        <div className="text-center mt-14">
          <Link href="/contact" className="inline-block border border-[#0A192F] hover:bg-[#0A192F] hover:text-white px-8 py-3 rounded-full text-sm font-medium transition">
            Interested in a specific project? Speak with us →
          </Link>
        </div>
      </div>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </div>
  );
}
