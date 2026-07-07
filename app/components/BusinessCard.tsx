import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface BusinessCardProps {
  title: string;
  description: string;
  highlights: string[];
  link: string;
}

export default function BusinessCard({ title, description, highlights, link }: BusinessCardProps) {
  return (
    <div className="business-card group bg-white p-8 rounded-3xl border border-[#E5E7EB] h-full flex flex-col">
      <div className="mb-6">
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#F8F5F0] text-[#C5A46E] text-xs tracking-[1.5px] font-semibold">
          VERTICAL
        </div>
      </div>
      
      <h3 className="section-heading text-2xl font-semibold tracking-tight mb-4 text-[#0A192F]">
        {title}
      </h3>
      
      <p className="text-[#475569] leading-relaxed mb-6 flex-1">
        {description}
      </p>

      <ul className="space-y-2 mb-7 text-sm text-[#334155]">
        {highlights.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="block w-1 h-1 rounded-full bg-[#C5A46E]"></span>
            {item}
          </li>
        ))}
      </ul>

      <Link 
        href={link} 
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A192F] group-hover:text-[#C5A46E] transition-colors"
      >
        Explore Projects <ArrowRight size={16} className="group-hover:translate-x-0.5 transition" />
      </Link>
    </div>
  );
}
