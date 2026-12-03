import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SERVICES } from '../data/portfolioData';

export interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={30}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="border-t border-[#0C0C0C]/15">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.1} y={24}>
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b"
                style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
              >
                <span
                  className="font-black leading-none text-[#0C0C0C] tabular-nums shrink-0 sm:w-[170px] md:w-[210px]"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </span>

                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2 sm:mb-3">
                    <h3
                      className="font-medium uppercase tracking-tight text-[#0C0C0C]"
                      style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    >
                      {service.name}
                    </h3>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.name)}
                      className="cursor-pointer inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#0C0C0C]/70 hover:text-[#0C0C0C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
                    >
                      <span>{service.startingRate}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
