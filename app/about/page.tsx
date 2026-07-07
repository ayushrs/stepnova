import { leadership } from '../lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const milestones = [
    { year: "2011", title: "Founded in Bhilwara", desc: "Stepnova Pvt Ltd established with a vision to create institutions of lasting value in Rajasthan." },
    { year: "2014", title: "First Hotel Property", desc: "Opened Stepnova Heritage Palace in Jaipur — our first 5-star heritage hotel." },
    { year: "2017", title: "Education Vertical Launch", desc: "Launched Rajasthan Institute of Excellence, our flagship professional college in Bhilwara." },
    { year: "2019", title: "Entry into Healthcare", desc: "Began construction of Stepnova Multi-Specialty Hospital, marking our entry into quality healthcare." },
    { year: "2022", title: "Jaipur Corporate Office", desc: "Established our corporate headquarters in Jaipur to support rapid growth across verticals." },
    { year: "2024", title: "Pan-Rajasthan Presence", desc: "Now operating premium hotels, leading schools, and advanced hospitals across Bhilwara and Jaipur." },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-[#0A192F] text-white py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#C5A46E] text-xs tracking-[4px] mb-3">EST. 2011 • RAJASTHAN</div>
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

      {/* Milestones */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="text-[#C5A46E] text-xs tracking-[3px] font-semibold">OUR JOURNEY</div>
          <h3 className="section-heading mt-2 text-4xl tracking-tight font-semibold">Key Milestones</h3>
        </div>

        <div className="space-y-4">
          {milestones.map((m, index) => (
            <div key={index} className="border-l-4 border-[#C5A46E] bg-white pl-7 py-5 pr-6 rounded-r-2xl flex flex-col md:flex-row gap-3 md:items-center">
              <div className="font-mono text-[#C5A46E] font-semibold w-20 tracking-tighter text-xl md:text-2xl flex-shrink-0">{m.year}</div>
              <div>
                <div className="font-semibold text-xl text-[#0A192F] tracking-tight">{m.title}</div>
                <div className="text-[#475569] mt-1 pr-2">{m.desc}</div>
              </div>
            </div>
          ))}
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
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-7">
                  <div className="font-semibold text-xl tracking-tight text-[#0A192F]">{leader.name}</div>
                  <div className="text-[#C5A46E] text-sm font-medium mt-0.5">{leader.role}</div>
                  <p className="mt-4 text-sm text-[#475569] leading-relaxed">{leader.bio}</p>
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
