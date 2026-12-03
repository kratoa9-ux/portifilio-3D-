import React from 'react';
import { CREATOR_PROFILE } from '../data/portfolioData';
import { ContactButton } from './ContactButton';

export interface FooterSectionProps {
  onOpenContact: () => void;
}

export function FooterSection({ onOpenContact }: FooterSectionProps) {
  return (
    <footer className="bg-[#0C0C0C] border-t border-white/10 px-6 md:px-10 py-14 sm:py-20 text-[#D7E2EA]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
            {CREATOR_PROFILE.role} · {CREATOR_PROFILE.location}
          </p>
          <h2 className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight">
            {CREATOR_PROFILE.fullName}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/80 pt-1">
            <a
              href={`tel:${CREATOR_PROFILE.phone.replace(/\s+/g, '')}`}
              className="hover:text-white transition-colors"
            >
              {CREATOR_PROFILE.phone}
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={`mailto:${CREATOR_PROFILE.email}`}
              className="hover:text-white transition-colors"
            >
              {CREATOR_PROFILE.email}
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={CREATOR_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Portfolio
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={CREATOR_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={CREATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href={CREATOR_PROFILE.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>

        <ContactButton onClick={onOpenContact} />
      </div>
    </footer>
  );
}
