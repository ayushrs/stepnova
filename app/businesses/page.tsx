import BusinessCard from '../components/BusinessCard';
import { businesses, projects } from '../lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function BusinessesPage() {
  // Signature projects per vertical
  const signatureByCategory: Record<string, any[]> = {
    "Hotels & Hospitality": projects.filter(p => p.category === 'Hotels').slice(0, 2),
    "Education": projects.filter(p => p.category === 'Education').slice(0, 2),
    "Healthcare": projects.filter(p => p.category === 'Healthcare').slice(0, 2),
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-[#0A192F] text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-[#C5A46E] tracking-[3px] text-xs mb-3">THREE VERTICALS. ONE STANDARD OF EXCELLENCE.</div>
          <h1 className="section-heading text-6xl tracking-[-2.2px] font-semibold">Our Businesses</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Stepnova operates across three focused verticals — Hotels & Hospitality, Education, and Healthcare — delivering excellence in every institution we build.
          </p>
        </div>
      </div>

      {/* Verticals */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {businesses.map((business, index) => (
          <div key={index} className="grid lg:grid-cols-12 gap-x-12 gap-y-9 items-start">
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <div className="text-[#C5A46E] text-xs tracking-[2.5px] font-medium mb-3">VERTICAL {String(index + 1).padStart(2, '0')}</div>
                <h3 className="section-heading text-[42px] leading-[1.05] tracking-[-1.5px] font-semibold">{business.title}</h3>
                
                <p className="mt-6 text-lg text-[#475569] leading-relaxed pr-4">{business.description}</p>

                <Link href={business.link} className="mt-7 inline-flex items-center gap-2 font-semibold text-base group">
                  See projects in this vertical <ArrowRight className="group-hover:translate-x-1 transition" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BusinessCard {...business} />

              {/* Signature projects */}
              <div className="mt-6">
                <div className="text-xs uppercase tracking-widest text-[#C5A46E] font-semibold mb-3 pl-1">SIGNATURE PROJECTS</div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {(signatureByCategory[business.title] || []).map((proj: any, idx: number) => (
                    <Link key={idx} href={`/projects/${proj.slug}`} className="group block rounded-2xl overflow-hidden border bg-white">
                      <div className="h-44 overflow-hidden relative">
                        <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                      </div>
                      <div className="p-5">
                        <div className="font-semibold tracking-tight text-lg">{proj.title}</div>
                        <div className="text-[#C5A46E] text-sm">{proj.location} • {proj.completion}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="border-t bg-white py-14">
        <div className="text-center max-w-md mx-auto px-6">
          <p className="text-[#475569]">Interested in partnering with us or exploring opportunities?</p>
          <Link href="/contact" className="mt-5 inline-block btn-gold px-8 py-3.5 rounded-full font-semibold">Get in touch with our leadership</Link>
        </div>
      </div>
    </div>
  );
}
