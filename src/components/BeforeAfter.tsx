"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  heightClass?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  heightClass = "h-[400px] md:h-[500px]"
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      className={`relative w-full ${heightClass} overflow-hidden rounded-sm select-none border border-primary/20 shadow-md cursor-ew-resize`}
    >
      {/* After Image (Full width background) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={afterImage}
          alt="After Transformation"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover pointer-events-none"
        />
        <span className="absolute bottom-4 right-4 bg-secondary/80 border border-primary/20 text-primary px-3 py-1 text-xs uppercase tracking-widest font-bold rounded shadow-md pointer-events-none">
          After
        </span>
      </div>

      {/* Before Image (Clip width based on slider) */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 w-full h-full min-w-[320px]" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
          <Image
            src={beforeImage}
            alt="Before Transformation"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover pointer-events-none"
          />
        </div>
        <span className="absolute bottom-4 left-4 bg-secondary/80 border border-primary/20 text-white px-3 py-1 text-xs uppercase tracking-widest font-bold rounded shadow-md pointer-events-none">
          Before
        </span>
      </div>

      {/* Divider Bar */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-primary z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Slider Handle Button */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-secondary border-2 border-primary text-primary flex items-center justify-center shadow-2xl z-20 transition-transform duration-200 hover:scale-110">
          <div className="flex items-center space-x-1">
            <span className="text-xs font-bold">&lt;</span>
            <span className="text-xs font-bold">&gt;</span>
          </div>
        </div>
      </div>
    </div>
  );
}
