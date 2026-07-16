import { leadership } from '../lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-[#0A192F] text-white py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#C5A46E] text-xs tracking-[4px] mb-3">EST. 2026 • RAJASTHAN</div>
          <h1 className="section-heading text-6xl md:text-7xl tracking-[-2.4px] font-semibold">A legacy of<br />excellence in Rajasthan.</h1>
          <p className="max-w-md mx-auto mt-6 text-white/80 text-xl">Building responsibly. Designing with soul. Delivering timeless value in Bhilwara and Jaipur.</p>
        </div>
      </div>

      {/* Our Story */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-[17px] leading-relaxed text-[#334155]">
        <div className="prose max-w-none">
          <p className="text-2xl text-[#0A192F] tracking-tight font-medium mb-8">Stepnova was born from a simple belief: Rajasthan deserves developments of international quality, rooted in its own culture and landscape.</p>
          
          <p>From our humble beginnings in Bhilwara, we have grown into one of Rajasthan’s most respected development houses in hospitality, education, and healthcare. Every institution we build is guided by integrity, excellence, and a deep commitment to the people of Rajasthan.</p>
          
          <p className="mt-5">We don’t just develop properties — we create hotels where guests feel at home, schools that shape future leaders, and hospitals that save lives and restore health.</p>
        </div>
      </div>

      {/* Vision + Mission */}
      <div className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-x-20 py-14">
          <div>
            <div className="text-[#C5A46E] font-semibold tracking-widest text-xs">OUR VISION</div>
            <div className="section-heading text-[42px] leading-none tracking-[-1.5px] mt-3 font-semibold text-[#0A192F]">To define the future of premium development in Rajasthan.</div>
          </div>
          <div className="text-[#475569] pt-2 text-[15px] leading-[1.7]">
            To create landmark spaces that harmoniously blend heritage and innovation — places that enrich lives and endure for generations.
          </div>
        </div>
        
        <div className="border-t max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-x-20 py-14">
          <div>
            <div className="text-[#C5A46E] font-semibold tracking-widest text-xs">OUR MISSION</div>
            <div className="section-heading text-[42px] leading-none tracking-[-1.5px] mt-3 font-semibold text-[#0A192F]">To deliver excellence across every vertical we serve.</div>
          </div>
          <div className="text-[#475569] pt-2 text-[15px] leading-[1.7]">
            We are committed to building responsibly, creating long-term stakeholder value, and setting the highest standards of quality, ethics and craftsmanship in everything we do.
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="bg-white py-16 border-y">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-[#C5A46E] text-sm tracking-[3px] font-semibold">THE PEOPLE BEHIND THE VISION</div>
            <h3 className="section-heading text-5xl tracking-[-1.6px] font-semibold text-[#0A192F] mt-1">Leadership</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((leader, i) => (
              <div key={i} className="leader-card bg-[#F8F5F0] rounded-3xl overflow-hidden border">
                <div className="aspect-[4/3.1] overflow-hidden">
                  <img src="WhatsApp Image 2026-07-15 at 8.34.38 PM.jpeg" alt={leader.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-7">
                  <div className="font-semibold text-xl tracking-tight text-[#0A192F]">{leader.name}</div>
                  <div className="text-[#C5A46E] text-sm font-medium mt-0.5">{leader.role}</div>
                  <p className="mt-4 text-sm text-[#475569] leading-relaxed">{leader.bio}</p>
                  {'socials' in leader && leader.socials && (
                    <div className="flex gap-3 mt-5">
                      <a href={leader.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E] transition-colors" aria-label="LinkedIn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                      </a>
                      <a href={leader.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E] transition-colors" aria-label="Instagram">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      </a>
                      <a href={leader.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E] transition-colors" aria-label="Facebook">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                      </a>
                      <a href={leader.socials.x} target="_blank" rel="noopener noreferrer" className="text-[#0A192F] hover:text-[#C5A46E] transition-colors" aria-label="X (Twitter)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="uppercase text-[#C5A46E] tracking-[3px] text-xs font-semibold">THE STEPNOVA WAY</div>
          <h2 className="section-heading text-5xl font-semibold tracking-tight mt-2">Our Core Values</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
          {[
            { title: "Craftsmanship", desc: "We obsess over every detail. Quality is never negotiable." },
            { title: "Integrity", desc: "We build trust through transparency, ethics and accountability." },
            { title: "Sustainability", desc: "Every project respects the land and future generations." },
            { title: "Heritage", desc: "We honour Rajasthan’s culture while embracing modern excellence." },
          ].map((v, i) => (
            <div key={i} className="p-8 border rounded-3xl bg-white">
              <div className="font-semibold text-xl tracking-tight mb-3 text-[#0A192F]">{v.title}</div>
              <p className="text-sm text-[#475569]">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pb-20">
        <Link href="/contact" className="btn-gold px-10 py-4 rounded-full inline-flex items-center gap-3 text-base font-semibold">
          Meet the team. Start a conversation. <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
