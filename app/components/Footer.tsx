import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { socialLinks, offices, contactEmail } from '../lib/utils';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0A192F] via-[#0A192F] to-[#050D1A] text-[#F8F5F0] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#C5A46E] flex items-center justify-center">
              <span className="text-[#0A192F] text-[13px] font-serif tracking-[-1.5px] font-semibold">SN</span>
            </div>
            <span className="font-semibold text-2xl tracking-[-1px]">STEPNOVA</span>
          </div>
          <p className="text-[#94A3B8] text-sm leading-relaxed max-w-[240px]">
            Crafting timeless spaces across Rajasthan with integrity, precision and heritage-inspired excellence.
          </p>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-7">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5A46E] hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5A46E] hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5A46E] hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a
              href={socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5A46E] hover:text-white transition-colors"
              aria-label="X (Twitter)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-semibold text-sm tracking-widest mb-5 text-[#C5A46E]">EXPLORE</div>
          <div className="flex flex-col gap-y-2.5 text-sm">
            <Link href="/about" className="hover:text-[#C5A46E] transition-colors">About Us</Link>
            <Link href="/businesses" className="hover:text-[#C5A46E] transition-colors">Our Businesses</Link>
            <Link href="/projects" className="hover:text-[#C5A46E] transition-colors">Featured Projects</Link>
            <Link href="/contact" className="hover:text-[#C5A46E] transition-colors">Contact</Link>
          </div>
        </div>

        {/* Offices */}
        <div>
          <div className="font-semibold text-sm tracking-widest mb-5 text-[#C5A46E]">OUR OFFICES</div>
          <div className="space-y-5 text-sm">
            {offices.map((office) => (
              <div key={office.city} className="flex gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[#C5A46E]" />
                <div>
                  <div className="font-medium">{office.label}</div>
                  <div className="text-[#94A3B8]">
                    {office.lines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="font-semibold text-sm tracking-widest mb-5 text-[#C5A46E]">CONNECT WITH US</div>
          <div className="space-y-3 text-sm">
            <a href={offices[1].phoneHref} className="flex items-center gap-3 hover:text-[#C5A46E] transition-colors">
              <Phone size={16} className="text-[#C5A46E]" /> {offices[1].phone}
            </a>
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-3 hover:text-[#C5A46E] transition-colors">
              <Mail size={16} className="text-[#C5A46E]" /> {contactEmail}
            </a>
            <div className="pt-3">
              <Link href="/contact" className="inline-block border border-[#C5A46E] text-[#C5A46E] hover:bg-[#C5A46E] hover:text-[#0A192F] px-6 py-2 rounded-full text-sm font-medium transition-all">
                Schedule a Meeting
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>© {new Date().getFullYear()} Stepnova Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-x-6">
            <span>Bhilwara • Jaipur</span>
            <span>Rajasthan, India</span>
          </div>
          <div>Designed for excellence.</div>
        </div>
      </div>
    </footer>
  );
}
