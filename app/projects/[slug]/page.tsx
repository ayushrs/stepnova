import { projects } from '../../lib/utils';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Calendar, Square } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative h-[68vh] min-h-[480px] bg-[#0A192F] flex items-end">
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/80" />

        <div className="relative max-w-5xl mx-auto px-6 pb-12 text-white w-full">
          <Link href="/projects" className="inline-flex items-center text-sm gap-2 mb-5 text-white/70 hover:text-white">
            <ArrowLeft size={16} /> Back to all projects
          </Link>

          <div className="text-[#C5A46E] uppercase tracking-[3px] text-xs mb-1">{project.category} • {project.location}</div>
          <h1 className="section-heading text-white text-6xl md:text-[66px] tracking-[-2.5px] leading-none font-semibold">{project.title}</h1>
          <div className="mt-4 inline-block px-4 py-1 bg-white/10 backdrop-blur text-sm rounded font-medium tracking-wide">{project.status}</div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-14 pb-20">
        <div className="grid md:grid-cols-5 gap-x-16">
          {/* Main content */}
          <div className="md:col-span-3">
            <div className="prose prose-lg text-[#334155] max-w-none">
              <p className="text-xl leading-snug tracking-tight text-[#0A192F] font-medium">{project.longDescription}</p>
            </div>

            <div className="mt-12">
              <div className="text-[#C5A46E] text-sm tracking-widest font-semibold mb-4">PROJECT HIGHLIGHTS</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-3 items-start bg-[#F8F5F0] p-5 rounded-2xl">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A46E] mt-2 flex-shrink-0" />
                    <span className="text-[#1E2937]">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar specs */}
          <div className="md:col-span-2 mt-12 md:mt-0">
            <div className="bg-white rounded-3xl border p-9 sticky top-8">
              <div className="space-y-8 text-sm">
                <div>
                  <div className="text-[#C5A46E] tracking-widest mb-1.5 flex items-center gap-2"><Square size={16} /> BUILT-UP AREA</div>
                  <div className="text-[#0A192F] text-[22px] font-semibold tracking-tight">{project.area}</div>
                </div>
                <div>
                  <div className="text-[#C5A46E] tracking-widest mb-1.5 flex items-center gap-2"><Calendar size={16} /> YEAR OF COMPLETION</div>
                  <div className="text-[#0A192F] text-[22px] font-semibold tracking-tight">{project.completion}</div>
                </div>
                <div>
                  <div className="text-[#C5A46E] tracking-widest mb-1.5 flex items-center gap-2"><MapPin size={16} /> LOCATION</div>
                  <div className="text-[#0A192F] leading-snug">{project.address}</div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t space-y-3">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-[15px] rounded-2xl font-semibold border border-[#C5A46E] text-[#0A192F] hover:bg-[#C5A46E]/10 transition"
                  >
                    Visit Live Website
                  </a>
                )}
                <Link href="/contact" className="btn-primary block w-full text-center py-[15px] rounded-2xl font-semibold">
                  Enquire About This Project
                </Link>
                <div className="text-center text-xs text-[#64748B] mt-4">
                  Our team will contact you within 24 hours
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery — project-specific images */}
        {project.gallery.length > 0 && (
          <div className="mt-16">
            <div className="text-[#C5A46E] text-xs tracking-[3px] font-medium mb-4">GALLERY</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.gallery.map((img, idx) => (
                <div key={idx} className="overflow-hidden rounded-2xl aspect-[16/10] bg-zinc-100">
                  <img
                    src={img}
                    alt={`${project.title} view ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 text-center">
          <Link href="/projects" className="text-sm font-medium hover:text-[#C5A46E] transition">← Explore more projects</Link>
        </div>
      </div>
    </div>
  );
}
