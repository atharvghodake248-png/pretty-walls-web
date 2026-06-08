"use client";

import React, { useEffect, useState, useRef } from "react";
import { siteConfig } from "@/content/site-config";
import { ShieldCheck, Award, Smile, Paintbrush } from "lucide-react";

interface CounterProps {
  target: number;
  duration?: number;
  suffix?: string;
}

function Counter({ target, duration = 1500, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = target;
    const range = end - start;
    if (range === 0) return;

    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic function
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(start + range * easeProgress);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [hasStarted, target, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function Stats() {
  const statIcons = [
    <Paintbrush key="paint" className="w-8 h-8 text-primary" />,
    <Smile key="smile" className="w-8 h-8 text-primary" />,
    <Award key="award" className="w-8 h-8 text-primary" />,
    <ShieldCheck key="shield" className="w-8 h-8 text-primary" />
  ];

  return (
    <section className="bg-secondary border-y border-primary/20 py-12 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {siteConfig.stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center p-4 border-r border-white/5 last:border-r-0 md:border-r-1 md:last:border-r-0"
          >
            <div className="w-14 h-14 rounded-full bg-secondary-light flex items-center justify-center mb-4 border border-primary/10">
              {statIcons[index] || <Award className="w-8 h-8 text-primary" />}
            </div>
            
            <div className="text-3xl sm:text-4xl font-serif font-bold text-white mb-1 tracking-wider">
              {stat.suffix === "★" ? (
                <span className="text-primary font-sans">{stat.value}</span>
              ) : stat.value === "3D" ? (
                <span className="text-primary font-sans">3D</span>
              ) : (
                <Counter target={stat.numericValue} suffix={stat.suffix} />
              )}
            </div>
            
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50 font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
