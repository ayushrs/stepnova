"use client";

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    quote: "We stayed at Stepnova Heritage Palace for our anniversary. The heritage experience combined with modern luxury is unmatched. We will definitely return.",
    name: "Rohan & Meera Malhotra",
    role: "Guests, Stepnova Heritage Palace, Jaipur",
  },
  {
    quote: "The Pushkar Lake Retreat has become our favourite destination. Every detail — from the architecture to service — reflects the highest standard. A true jewel in Rajasthan.",
    name: "Vikram & Sunita Agarwal",
    role: "Frequent Guests & Corporate Partners",
  },
  {
    quote: "Partnering with Stepnova for our new corporate training centre at their education campus has been excellent. Professional, transparent and high-quality execution.",
    name: "Arjun Khanna",
    role: "CEO, Apex Capital Partners",
  },
  {
    quote: "My father received exceptional cardiac care at Stepnova Heart Institute. The doctors and facilities are truly world-class. We are deeply grateful.",
    name: "Dr. & Mrs. Nandita Singh",
    role: "Patient Family, Stepnova Heart Institute",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8 px-1">
        <div>
          <div className="uppercase tracking-[3px] text-xs text-[#C5A46E] font-semibold mb-1">TRUSTED BY DISCERNING CLIENTS</div>
          <h3 className="section-heading text-3xl font-semibold tracking-tight text-[#0A192F]">What Our Clients Say</h3>
        </div>
        
        <div className="hidden sm:flex gap-2">
          <button onClick={prev} className="p-3 rounded-full border hover:bg-white transition border-[#E5E7EB]">
            <ChevronLeft size={18} />
          </button>
          <button onClick={next} className="p-3 rounded-full border hover:bg-white transition border-[#E5E7EB]">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="relative min-h-[210px] bg-white rounded-3xl border border-[#E5E7EB] p-10 md:p-12">
        <Quote className="absolute top-9 left-9 text-[#C5A46E] opacity-20" size={42} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <p className="text-xl md:text-[21px] leading-tight tracking-[-0.2px] text-[#1E2937]">
              “{testimonials[current].quote}”
            </p>
            <div className="mt-8">
              <div className="font-semibold text-[#0A192F]">{testimonials[current].name}</div>
              <div className="text-sm text-[#64748B] mt-0.5">{testimonials[current].role}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile arrows */}
      <div className="flex sm:hidden justify-center gap-3 mt-4">
        <button onClick={prev} className="p-3 rounded-full border hover:bg-white transition border-[#E5E7EB]">
          <ChevronLeft size={18} />
        </button>
        <button onClick={next} className="p-3 rounded-full border hover:bg-white transition border-[#E5E7EB]">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="text-center mt-6 text-xs tracking-widest text-[#64748B]">
        {current + 1} / {testimonials.length}
      </div>
    </div>
  );
}
