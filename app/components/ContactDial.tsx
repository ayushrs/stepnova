'use client';

import { useState } from 'react';
import { Phone, MessageSquare, Mail, MessageCircle, X } from 'lucide-react';
import clsx from 'clsx';

export default function ContactDial() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDial = () => setIsOpen(!isOpen);

  return (
    <div
      className={clsx(
        "fixed bottom-6 left-6 z-50 flex flex-col-reverse items-center gap-4 transition-all duration-300",
        isOpen ? "contact-dial is-open" : "contact-dial"
      )}
      id="contactDial"
    >
      <button
        onClick={toggleDial}
        className="w-14 h-14 rounded-full bg-[#0A192F] text-[#C5A46E] flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-200 border border-[#C5A46E]/30 hover:border-[#C5A46E] cursor-pointer"
        id="contactDialToggle"
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
      >
        <div className="relative w-6 h-6 flex items-center justify-center">
          <X className={clsx(
            "absolute transition-all duration-300 transform w-6 h-6",
            isOpen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90 pointer-events-none"
          )} />
          <Phone className={clsx(
            "absolute transition-all duration-300 transform w-6 h-6",
            isOpen ? "opacity-0 scale-50 rotate-90 pointer-events-none" : "opacity-100 scale-100 rotate-0"
          )} />
        </div>
      </button>

      {/* Items */}
      <div 
        className={clsx(
          "flex flex-col gap-3 transition-all duration-300",
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <a
          className="contact-dial__item w-12 h-12 rounded-full bg-white text-[#0A192F] flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 border border-slate-200 hover:text-[#C5A46E] hover:border-[#C5A46E] cursor-pointer"
          style={{ '--i': 1 } as React.CSSProperties}
          href="tel:+919588093005"
          aria-label="Call us"
          title="Call us"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          className="contact-dial__item w-12 h-12 rounded-full bg-white text-[#0A192F] flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 border border-slate-200 hover:text-[#C5A46E] hover:border-[#C5A46E] cursor-pointer"
          style={{ '--i': 2 } as React.CSSProperties}
          href="sms:+919588093005"
          aria-label="Send an SMS"
          title="Send an SMS"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
        <a
          className="contact-dial__item w-12 h-12 rounded-full bg-white text-[#0A192F] flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 border border-slate-200 hover:text-[#C5A46E] hover:border-[#C5A46E] cursor-pointer"
          style={{ '--i': 3 } as React.CSSProperties}
          href="mailto:stepnovapvtltd@gmail.com"
          aria-label="Email us"
          title="Email us"
        >
          <Mail className="w-5 h-5" />
        </a>
        <a
          className="contact-dial__item w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 hover:brightness-105 cursor-pointer"
          style={{ '--i': 4 } as React.CSSProperties}
          href="https://wa.me/919588093005"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
