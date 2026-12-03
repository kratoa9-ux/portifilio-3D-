import React, { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolioData';
import {
  calculateMarqueeOffset,
  calculateMarqueeTransforms,
} from '../utils/portfolioMath';
import { ResilientImage } from './ResilientImage';

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset = calculateMarqueeOffset(
        window.scrollY,
        sectionTop,
        window.innerHeight
      );
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = 0;
      });
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const { row1X, row2X } = calculateMarqueeTransforms(offset);
  const row1Items = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Items = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section
      ref={sectionRef}
      aria-label="3D & Motion Showreel Marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${row1X}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1Items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141414]"
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                loading="lazy"
                fallbackLabel="3D Motion Showcase"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max -ml-[1200px]"
          style={{
            transform: `translate3d(${row2X}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row2Items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141414]"
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                loading="lazy"
                fallbackLabel="3D Visual Reel"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
