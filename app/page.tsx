"use client";

import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { projects, businesses } from './lib/utils';
import ProjectCard from './components/ProjectCard';
import BusinessCard from './components/BusinessCard';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import HeroSlider from './components/HeroSlider';
import { useState } from 'react';
import ProjectModal from './components/ProjectModal';
import { Project } from './lib/utils';

export default function Home() {
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const featuredProjects = projects.slice(0, 6);

  return (
    <div>
      {/* HERO SLIDER — Image Banner Slider right after transparent header */}
      <HeroSlider />

      {/* TRUST BAR / STATS */}
      <div className="border-b pt-1">
        <Stats />
      </div>

      {/* BUSINESSES TEASER */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="uppercase text-[#C5A46E] text-sm font-semibold tracking-[3px]">WHAT WE BUILD</div>
            <h2 className="section-heading text-5xl tracking-[-1.6px] font-semibold mt-1">Our Businesses</h2>
          </div>
          <Link href="/businesses" className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#C5A46E] hover:text-[#0A192F]">
            VIEW ALL VERTICALS <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {businesses.map((biz, idx) => (
            <BusinessCard key={idx} {...biz} />
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-white py-16 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-y-4 mb-9">
            <div>
              <div className="uppercase tracking-[3px] text-[#C5A46E] text-sm font-semibold">SIGNATURE DEVELOPMENTS</div>
              <h2 className="section-heading text-[#0A192F] text-5xl tracking-[-1.5px] font-semibold">Featured Projects</h2>
            </div>
            <Link href="/projects" className="group inline-flex items-center gap-2 font-semibold text-[#0A192F]">
              Browse all projects <ArrowRight className="group-hover:translate-x-0.5 transition" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard 
                key={project.slug} 
                project={project} 
                onQuickView={(p) => setModalProject(p)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS / PRESENCE */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10 items-center">
          <div className="lg:col-span-5">
            <div className="uppercase text-xs tracking-[3px] text-[#C5A46E] font-semibold mb-2">DEEP ROOTS IN RAJASTHAN</div>
            <h2 className="section-heading text-5xl tracking-tight font-semibold leading-none">Present in<br />Bhilwara & Jaipur</h2>
            <p className="mt-6 text-[#475569] text-[15px] max-w-md">
              Our headquarters in Bhilwara anchors our operations, while our Jaipur office drives strategy and new opportunities across the state.
            </p>
            <Link href="/about" className="mt-7 inline-flex text-sm items-center gap-2 font-semibold text-[#0A192F] hover:text-[#C5A46E]">
              Learn about our journey <ArrowRight size={16} />
            </Link>
          </div>

          <div className="lg:col-span-7 grid md:grid-cols-2 gap-5">
            <div className="location-card bg-white p-8 rounded-3xl border border-[#E5E7EB]">
              <div className="font-semibold text-2xl tracking-tight mb-1">Bhilwara</div>
              <div className="text-[#C5A46E] text-sm tracking-widest mb-6">HEADQUARTERS</div>
              <div className="space-y-1 text-sm text-[#334155]">
                Industrial Area, Bhilwara<br />Rajasthan 311001<br /><br />
                +91 94140 12345
              </div>
            </div>
            <div className="location-card bg-white p-8 rounded-3xl border border-[#E5E7EB]">
              <div className="font-semibold text-2xl tracking-tight mb-1">Jaipur</div>
              <div className="text-[#C5A46E] text-sm tracking-widest mb-6">CORPORATE OFFICE</div>
              <div className="space-y-1 text-sm text-[#334155]">
                C-Scheme, Jaipur<br />Rajasthan 302001<br /><br />
                +91 141 406 7788
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F8F5F0] py-20 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <Testimonials />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-heading text-5xl tracking-[-1.4px] font-semibold leading-[1.05]">Let's build something<br />extraordinary together.</h2>
          <p className="mt-5 text-[#475569]">Whether you’re looking for a hotel partnership, education collaboration, or healthcare project — we’d love to speak with you.</p>
          
          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary px-9 py-[17px] rounded-full text-base font-semibold inline-block">
              Speak with Our Team
            </Link>
            <Link href="/projects" className="btn-outline px-9 py-[17px] rounded-full text-base font-semibold inline-block">
              See All Projects
            </Link>
          </div>
        </div>
      </section>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </div>
  );
}
