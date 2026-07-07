"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface Stat {
  number: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { number: 11, suffix: '', label: 'Hotels, Schools & Hospitals' },
  { number: 28, suffix: '', label: 'Lakh Sq. Ft. Developed' },
  { number: 14, suffix: '', label: 'Years of Excellence' },
  { number: 2, suffix: '', label: 'Cities • Bhilwara & Jaipur' },
];

function AnimatedNumber({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1600;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E5E7EB]">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white py-9 px-6 text-center">
          <div className="stat-number text-5xl font-semibold tracking-tighter text-[#0A192F]">
            <AnimatedNumber target={stat.number} />
            {stat.suffix}
          </div>
          <div className="mt-2 text-sm text-[#475569] font-medium tracking-wide">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
